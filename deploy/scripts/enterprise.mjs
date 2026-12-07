// enterprise.mjs — read and write the encrypted part of a private (v8
// "enterprise") Flux app spec, as its owner.
//
// A private spec publishes `compose: []` and `contacts: []`; the real ones
// travel in `enterprise`, encrypted to an RSA key that only Flux nodes hold for
// that (owner, app) pair. The owner can still read and update them:
//
//   READ   POST /apps/getpublickey {name, owner} → the app's RSA public key.
//          Wrap a fresh AES-256 key with it (RSA-OAEP/SHA-256, over the
//          BASE64 of the key — that is what the node unwraps) and send it as
//          the `enterprise-key` header on GET /apps/appspecifications/<name>/true
//          with an owner `zelidauth`. The node answers with `enterprise` set to
//          base64(nonce(12) || AES-GCM(JSON{contacts, compose}) || tag(16)),
//          encrypted to OUR key.
//   WRITE  base64(wrappedKey || nonce(12) || AES-GCM(JSON{contacts, compose})
//          || tag(16)) — the same blob FluxOS's own deploy UI produces, so the
//          nodes decrypt it exactly as they do a UI-made update.
//
// Formats verified against FluxOS (ZelBack/src/services/utils/enterpriseHelper.js
// and enterpriseEncryption.js) and the FluxCloud web client
// (src/features/deploy/enterprise.ts). Decryption only works through a node
// running ArcaneOS; api.runonflux.io routes there.

import crypto from 'node:crypto';

const NONCE = 12;
const TAG = 16;

/** Wrap a raw AES key for the network: RSA-OAEP(SHA-256) over its base64. */
export function wrapKey(aesKey, rsaPublicKeyB64) {
  const rsa = crypto.createPublicKey({
    key: Buffer.from(rsaPublicKeyB64, 'base64'),
    format: 'der',
    type: 'spki',
  });
  return crypto
    .publicEncrypt(
      { key: rsa, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' },
      Buffer.from(aesKey.toString('base64')),
    )
    .toString('base64');
}

/** AES-256-GCM → nonce || ciphertext || tag. */
export function sealAes(plain, aesKey) {
  const nonce = crypto.randomBytes(NONCE);
  const c = crypto.createCipheriv('aes-256-gcm', aesKey, nonce);
  const ct = Buffer.concat([c.update(plain, 'utf8'), c.final()]);
  return Buffer.concat([nonce, ct, c.getAuthTag()]);
}

/** Inverse of sealAes. Throws if the tag does not verify. */
export function openAes(sealed, aesKey) {
  const d = crypto.createDecipheriv('aes-256-gcm', aesKey, sealed.subarray(0, NONCE));
  d.setAuthTag(sealed.subarray(sealed.length - TAG));
  return Buffer.concat([d.update(sealed.subarray(NONCE, sealed.length - TAG)), d.final()]).toString(
    'utf8',
  );
}

/** The `enterprise` blob a spec carries: base64(wrappedKey || nonce || ct || tag). */
export function buildEnterpriseBlob(payload, rsaPublicKeyB64) {
  const aes = crypto.randomBytes(32);
  const wrapped = Buffer.from(wrapKey(aes, rsaPublicKeyB64), 'base64');
  return Buffer.concat([wrapped, sealAes(JSON.stringify(payload), aes)]).toString('base64');
}

async function jsonOf(res, what) {
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    throw new Error(`${what}: non-JSON reply (${res.status}) ${text.slice(0, 120)}`);
  }
  if (body?.status !== 'success') {
    const d = body?.data;
    throw new Error(`${what}: ${d?.message ?? JSON.stringify(d ?? body).slice(0, 200)}`);
  }
  return body.data;
}

/** The network's RSA public key for (name, owner). */
export async function appPublicKey(api, name, owner, zelidauth) {
  // Body sent as a plain string, like every other FluxOS POST in these tools
  // (see postFlux in update-image.mjs for why a JSON content-type hangs).
  const res = await fetch(`${api}/apps/getpublickey`, {
    method: 'POST',
    body: JSON.stringify({ name, owner }),
    headers: zelidauth ? { zelidauth } : {},
    signal: AbortSignal.timeout(60_000),
  });
  return jsonOf(res, `${name} getpublickey`);
}

/** Decrypt a private app's {contacts, compose} as its owner. */
export async function readEnterprise(api, name, owner, zelidauth) {
  const pub = await appPublicKey(api, name, owner, zelidauth);
  const aes = crypto.randomBytes(32);
  const res = await fetch(`${api}/apps/appspecifications/${name}/true`, {
    headers: { zelidauth, 'enterprise-key': wrapKey(aes, pub), 'x-apicache-bypass': 'true' },
    signal: AbortSignal.timeout(60_000),
  });
  const spec = await jsonOf(res, `${name} decrypt`);
  if (typeof spec.enterprise !== 'string' || !spec.enterprise) {
    throw new Error(`${name} decrypt: no enterprise blob in the reply`);
  }
  const plain = JSON.parse(openAes(Buffer.from(spec.enterprise, 'base64'), aes));
  if (!Array.isArray(plain.compose) || !plain.compose.length) {
    throw new Error(`${name} decrypt: decrypted spec has no components`);
  }
  return { contacts: plain.contacts ?? [], compose: plain.compose };
}

/** Encrypt {contacts, compose} for a private app's update. */
export async function writeEnterprise(api, name, owner, payload, zelidauth) {
  const pub = await appPublicKey(api, name, owner, zelidauth);
  return buildEnterpriseBlob({ contacts: payload.contacts, compose: payload.compose }, pub);
}
