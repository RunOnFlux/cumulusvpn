/**
 * Revenue metrics from the chain (admin page /revenue.html, API /api/revenue).
 *
 * Every paid entitlement — direct FLUX and card / Apple / Google through the
 * payments bridge — is a FLUX tx to the payment address with a `CVPN1:<code>`
 * OP_RETURN memo (docs/04-payments.md, docs/18-payments-bridge.md). Bridge
 * settlements are sent from the treasury wallet, so the sender tells the rail.
 * A "user" is one payment code (one device key).
 *
 * Days paid = FLUX received ÷ price-per-30-days at that block × 30, using the
 * same price schedule the gateways apply. Payments stack; a gap longer than
 * GRACE_DAYS starts a new paid period.
 *
 * Not visible on chain (needs the bridge DB or the store consoles): which of
 * Stripe / Apple / Google, fees, refunds, auto-renew state, vouchers.
 */

const DAY_MS = 86_400_000;
export const GRACE_DAYS = 3;

/** "20@0,12@2986310,10@3033744" → [{ height, price }] sorted by height. */
export function parseSchedule(schedule) {
  return String(schedule || '')
    .split(',')
    .map((part) => {
      const [price, height] = part.split('@').map(Number);
      return { price, height };
    })
    .filter((s) => Number.isFinite(s.price) && s.price > 0 && Number.isFinite(s.height))
    .sort((a, b) => a.height - b.height);
}

export function priceAt(schedule, height) {
  let price = null;
  for (const s of schedule) if (height >= s.height) price = s.price;
  return price;
}

/** Text of the first OP_RETURN output, or null. Handles direct, PUSHDATA1 and PUSHDATA2 pushes. */
export function opReturnText(vout) {
  for (const o of vout || []) {
    const hex = o?.scriptPubKey?.hex || '';
    if (!hex.startsWith('6a') || hex.length < 4) continue;
    const op = parseInt(hex.slice(2, 4), 16);
    let start = 4;
    if (op === 0x4c) start = 6;
    else if (op === 0x4d) start = 8;
    else if (op > 0x4b) continue;
    const bytes = new Uint8Array((hex.length - start) / 2);
    for (let i = 0; i < bytes.length; i++)
      bytes[i] = parseInt(hex.slice(start + i * 2, start + i * 2 + 2), 16);
    return new TextDecoder().decode(bytes);
  }
  return null;
}

/**
 * Explorer (insight) txs → confirmed CumulusVPN payments, oldest first.
 * Txs without a CVPN1 memo, with nothing paid to the address, before the first
 * schedule entry, or unconfirmed are skipped.
 */
export function normalizePayments(txs, { paymentAddress, treasuryAddress, schedule }) {
  const seen = new Set();
  const out = [];
  for (const t of txs) {
    if (!t || seen.has(t.txid)) continue;
    seen.add(t.txid);
    const height = t.blockheight;
    if (!Number.isFinite(height) || height < 0) continue;
    const memo = opReturnText(t.vout);
    if (!memo || !memo.startsWith('CVPN1:')) continue;
    const flux = (t.vout || [])
      .filter((o) => (o?.scriptPubKey?.addresses || []).includes(paymentAddress))
      .reduce((sum, o) => sum + Number(o.value), 0);
    const price = priceAt(schedule, height);
    if (!(flux > 0) || !price) continue;
    const fiat = Boolean(treasuryAddress) && (t.vin || []).some((v) => v?.addr === treasuryAddress);
    out.push({
      txid: t.txid,
      time: (t.blocktime || t.time) * 1000,
      height,
      code: memo.slice('CVPN1:'.length).trim(),
      flux,
      days: (flux / price) * 30,
      rail: fiat ? 'fiat' : 'flux',
    });
  }
  return out.sort((a, b) => a.time - b.time || a.height - b.height);
}

/** monthly (one month), annual, multi (prepaid months), or partial (a top-up of under 25 days). */
export function planOf(days) {
  if (days >= 300) return 'annual';
  if (days < 25) return 'partial';
  if (days < 45) return 'monthly';
  return 'multi';
}

const monthKey = (ms) => new Date(ms).toISOString().slice(0, 7);

function nextMonthStart(key) {
  const [y, m] = key.split('-').map(Number);
  return Date.UTC(m === 12 ? y + 1 : y, m === 12 ? 0 : m, 1);
}

/**
 * Payments → the metrics the revenue page shows.
 * @param {ReturnType<typeof normalizePayments>} payments
 * @param {{ now: number, fluxUsd: number|null, cardMonthlyUsd: number, cardAnnualUsd: number }} opts
 */
export function summarize(payments, { now, fluxUsd, cardMonthlyUsd, cardAnnualUsd }) {
  const grace = GRACE_DAYS * DAY_MS;
  const byCode = new Map();
  for (const p of payments) {
    if (!byCode.has(p.code)) byCode.set(p.code, []);
    byCode.get(p.code).push(p);
  }

  const users = [];
  const renewal = {
    fiatMonthly: { renewed: 0, lapsed: 0 },
    fluxMonthly: { renewed: 0, lapsed: 0 },
    fluxMulti: { renewed: 0, lapsed: 0 },
    annual: { renewed: 0, lapsed: 0 },
  };
  for (const [code, list] of byCode) {
    const periods = [];
    let paidUntil = null;
    const endOf = [];
    for (const p of list) {
      if (paidUntil === null || p.time > paidUntil + grace) {
        periods.push({ start: p.time, end: 0 });
        paidUntil = p.time;
      }
      paidUntil = Math.max(paidUntil, p.time) + p.days * DAY_MS;
      periods[periods.length - 1].end = paidUntil;
      endOf.push(periods.length - 1);
    }
    // Renewal: once the period a payment belongs to has ended, did the same code pay again in time?
    list.forEach((p, i) => {
      const plan = planOf(p.days);
      if (plan === 'partial') return;
      const end = periods[endOf[i]].end;
      const next = list[i + 1];
      const key =
        plan === 'annual' ? 'annual' : `${p.rail}${plan === 'monthly' ? 'Monthly' : 'Multi'}`;
      if (!renewal[key]) return;
      if (next && next.time <= end + grace) renewal[key].renewed++;
      else if (end + grace < now) renewal[key].lapsed++;
    });
    const planPayment =
      [...list].reverse().find((p) => planOf(p.days) !== 'partial') || list[list.length - 1];
    users.push({
      code,
      first: list[0].time,
      paidUntil,
      periods,
      rail: list[list.length - 1].rail,
      plan: planOf(planPayment.days),
      planFlux: planPayment.flux,
      planDays: planPayment.days,
    });
  }

  const active = users.filter((u) => u.paidUntil > now);
  const fiatActive = active.filter((u) => u.rail === 'fiat');
  const fluxActive = active.filter((u) => u.rail === 'flux');
  const fiatMonthlyN = fiatActive.filter((u) => u.plan !== 'annual').length;
  const fiatAnnualN = fiatActive.filter((u) => u.plan === 'annual').length;
  const fluxMonthlyFlux = fluxActive.reduce((s, u) => s + u.planFlux / (u.planDays / 30), 0);
  const mrr = {
    fiatMonthly: fiatMonthlyN * cardMonthlyUsd,
    fiatAnnual: (fiatAnnualN * cardAnnualUsd) / 12,
    flux: fluxUsd === null ? null : fluxMonthlyFlux * fluxUsd,
  };
  mrr.total = mrr.fiatMonthly + mrr.fiatAnnual + (mrr.flux ?? 0);

  // Month-by-month: new payers (by first payment) and paid-up users at month end, split by latest rail.
  const months = [];
  if (payments.length) {
    for (let key = monthKey(payments[0].time); ; key = monthKey(nextMonthStart(key))) {
      const end = Math.min(nextMonthStart(key), now);
      const row = {
        month: key,
        partial: end === now,
        new: { fiat: 0, flux: 0 },
        active: { fiat: 0, flux: 0 },
      };
      for (const u of users) {
        if (monthKey(u.first) === key) row.new[u.rail]++;
        if (u.periods.some((p) => p.start <= end && end < p.end)) row.active[u.rail]++;
      }
      months.push(row);
      if (nextMonthStart(key) > now) break;
    }
  }

  const cohorts = new Map();
  for (const u of users) {
    const key = monthKey(u.first);
    const c = cohorts.get(key) || { month: key, users: 0, active: 0 };
    c.users++;
    if (u.paidUntil > now) c.active++;
    cohorts.set(key, c);
  }

  const fiatPays = payments.filter((p) => p.rail === 'fiat');
  const monthlySales = fiatPays.filter((p) => planOf(p.days) === 'monthly').length;
  const annualSales = fiatPays.filter((p) => planOf(p.days) === 'annual').length;
  const fluxDirect = payments.filter((p) => p.rail === 'flux').reduce((s, p) => s + p.flux, 0);

  return {
    users: {
      everPaid: users.length,
      active: active.length,
      lapsed: users.length - active.length,
      activeFiatMonthly: fiatMonthlyN,
      activeFiatAnnual: fiatAnnualN,
      activeFlux: fluxActive.length,
      activeFluxByPlan: {
        monthly: fluxActive.filter((u) => u.plan === 'monthly').length,
        annual: fluxActive.filter((u) => u.plan === 'annual').length,
        multi: fluxActive.filter((u) => u.plan === 'multi').length,
      },
    },
    mrr,
    arr: mrr.total * 12,
    fluxMonthlyFlux,
    renewal,
    months,
    cohorts: [...cohorts.values()].sort((a, b) => a.month.localeCompare(b.month)),
    toDate: {
      payments: payments.length,
      fiatMonthlySales: monthlySales,
      fiatAnnualSales: annualSales,
      fiatPartial: fiatPays.length - monthlySales - annualSales,
      fiatUsd: monthlySales * cardMonthlyUsd + annualSales * cardAnnualUsd,
      fluxDirectPayments: payments.length - fiatPays.length,
      fluxDirect,
      fluxDirectUsd: fluxUsd === null ? null : fluxDirect * fluxUsd,
    },
  };
}

/**
 * FLUX/USD from the Flux rates API (viprates): `[fiat, crypto, ...]` where
 * fiat is `[{code, rate}]` per 1 BTC and crypto is `{SYMBOL: btc}` per coin.
 * Null when the shape or values are unusable.
 */
export function fluxUsdFromRates(body) {
  if (!Array.isArray(body) || !Array.isArray(body[0]) || !body[1]) return null;
  const usdPerBtc = body[0].find((r) => r?.code === 'USD')?.rate;
  const btcPerFlux = body[1].FLUX;
  const usd = Number(usdPerBtc) * Number(btcPerFlux);
  return Number.isFinite(usd) && usd > 0 ? usd : null;
}
