import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { buildEnterpriseBlob, openAes, sealAes, wrapKey } from '../scripts/enterprise.mjs';

// Stand-in for the network's per-app RSA key (FluxOS uses 4096-bit; size only
// changes the wrapped-key length, which the node reads from its own key).
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const pubB64 = publicKey.export({ format: 'der', type: 'spki' }).toString('base64');
const WRAPPED = 256; // 2048-bit RSA → 256-byte ciphertext

// What a node does with the wrapped key: RSA-OAEP/SHA-256 → base64 → raw key.
const unwrap = (wrapped) =>
  Buffer.from(
    crypto
      .privateDecrypt(
        { key: privateKey, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' },
        wrapped,
      )
      .toString('utf8'),
    'base64',
  );

test('a wrapped key unwraps to the same AES key (the node expects the base64 form)', () => {
  const aes = crypto.randomBytes(32);
  assert.deepEqual(unwrap(Buffer.from(wrapKey(aes, pubB64), 'base64')), aes);
});

test('sealAes/openAes round-trip as nonce || ciphertext || tag', () => {
  const aes = crypto.randomBytes(32);
  const sealed = sealAes('{"compose":[1]}', aes);
  assert.equal(sealed.length, 12 + Buffer.byteLength('{"compose":[1]}') + 16);
  assert.equal(openAes(sealed, aes), '{"compose":[1]}');
});

test('a tampered blob is rejected, not decrypted to garbage', () => {
  const aes = crypto.randomBytes(32);
  const sealed = sealAes('secret', aes);
  sealed[14] ^= 1;
  assert.throws(() => openAes(sealed, aes));
});

test('the enterprise blob decrypts the way a node reads it', () => {
  const payload = {
    contacts: ['F_S_CONTACTS=x'],
    compose: [{ name: 'gateway', repotag: 'ghcr.io/runonflux/cumulusvpn-gateway:0.4.6' }],
  };
  const blob = Buffer.from(buildEnterpriseBlob(payload, pubB64), 'base64');
  const aes = unwrap(blob.subarray(0, WRAPPED));
  assert.deepEqual(JSON.parse(openAes(blob.subarray(WRAPPED), aes)), payload);
});
