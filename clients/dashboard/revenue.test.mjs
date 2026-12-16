// node --test clients/dashboard/revenue.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  fluxUsdFromRates,
  normalizePayments,
  opReturnText,
  parseSchedule,
  planOf,
  priceAt,
  summarize,
} from './revenue.js';

const PAY = 't3PaymentAddressExample';
const TRE = 't1TreasuryAddressExample';
const SCHED = parseSchedule('20@0,12@2000,10@3000');
const DAY = 86_400_000;
const T0 = Date.UTC(2026, 9, 1); // 2026-10-01

const hexOf = (s) => Buffer.from(s, 'utf8').toString('hex');
const memoOut = (text) => ({
  value: '0',
  scriptPubKey: { hex: '6a' + text.length.toString(16).padStart(2, '0') + hexOf(text) },
});

function tx(id, { day, height = 3500, flux, code, from = 't1Someone', to = PAY, memo }) {
  return {
    txid: id,
    blockheight: height,
    time: (T0 + day * DAY) / 1000,
    vin: [{ addr: from }],
    vout: [
      { value: String(flux), scriptPubKey: { addresses: [to] } },
      memoOut(memo ?? `CVPN1:${code}`),
    ],
  };
}

const ctx = { paymentAddress: PAY, treasuryAddress: TRE, schedule: SCHED };
const prices = { fluxUsd: 0.05, cardMonthlyUsd: 1.99, cardAnnualUsd: 14.99 };

test('price schedule picks the price in force at a height', () => {
  assert.deepEqual(
    SCHED.map((s) => s.price),
    [20, 12, 10],
  );
  assert.equal(priceAt(SCHED, 1999), 20);
  assert.equal(priceAt(SCHED, 2000), 12);
  assert.equal(priceAt(SCHED, 9999), 10);
});

test('OP_RETURN memo decodes for direct and PUSHDATA1 pushes', () => {
  assert.equal(opReturnText([memoOut('CVPN1:abc')]), 'CVPN1:abc');
  const long = 'CVPN1:' + 'x'.repeat(80);
  assert.equal(
    opReturnText([{ scriptPubKey: { hex: '6a4c' + long.length.toString(16) + hexOf(long) } }]),
    long,
  );
  assert.equal(opReturnText([{ scriptPubKey: { hex: '76a914' } }]), null);
});

test('payments: rail from the treasury sender, days from the price at that block, junk skipped', () => {
  const p = normalizePayments(
    [
      tx('a', { day: 0, height: 1000, flux: 20, code: 'A' }), // 20 FLUX at price 20 = 30 days
      tx('b', { day: 1, height: 3500, flux: 120, code: 'B', from: TRE }), // annual by card
      tx('c', { day: 2, flux: 10, code: 'C', memo: 'hello' }), // no CVPN1 memo
      tx('d', { day: 3, flux: 10, code: 'D', to: 't1Elsewhere' }), // nothing to the payment address
      { ...tx('e', { day: 4, flux: 10, code: 'E' }), blockheight: -1 }, // unconfirmed
      tx('a', { day: 0, height: 1000, flux: 20, code: 'A' }), // duplicate txid
    ],
    ctx,
  );
  assert.deepEqual(
    p.map((x) => [x.code, x.rail, Math.round(x.days)]),
    [
      ['A', 'flux', 30],
      ['B', 'fiat', 360],
    ],
  );
});

test('plan buckets', () => {
  assert.equal(planOf(1), 'partial');
  assert.equal(planOf(30), 'monthly');
  assert.equal(planOf(90), 'multi');
  assert.equal(planOf(360), 'annual');
});

test('summary: active users, MRR by plan, renewal and lapse', () => {
  const payments = normalizePayments(
    [
      // M: monthly by card, renewed once (day 0, day 31) → paid to ~day 60
      tx('m1', { day: 0, flux: 10, code: 'M', from: TRE }),
      tx('m2', { day: 31, flux: 10, code: 'M', from: TRE }),
      // L: monthly by card, lapsed (paid day 0 only)
      tx('l1', { day: 0, flux: 10, code: 'L', from: TRE }),
      // Y: annual by card
      tx('y1', { day: 10, flux: 120, code: 'Y', from: TRE }),
      // F: FLUX, prepaid 3 months on day 20 → active until ~day 110
      tx('f1', { day: 20, flux: 30, code: 'F' }),
    ],
    ctx,
  );
  const now = T0 + 50 * DAY;
  const s = summarize(payments, { now, ...prices });
  assert.equal(s.users.everPaid, 4);
  assert.equal(s.users.active, 3); // M, Y, F
  assert.equal(s.users.activeFiatMonthly, 1);
  assert.equal(s.users.activeFiatAnnual, 1);
  assert.equal(s.users.activeFlux, 1);
  assert.equal(s.mrr.fiatMonthly, 1.99);
  assert.ok(Math.abs(s.mrr.fiatAnnual - 14.99 / 12) < 1e-9);
  assert.ok(Math.abs(s.mrr.flux - 10 * 0.05) < 1e-9); // 30 FLUX per 3 months = 10 FLUX a month
  assert.deepEqual(s.renewal.fiatMonthly, { renewed: 1, lapsed: 1 }); // M renewed, L lapsed; M's 2nd period still running
  assert.deepEqual(s.toDate, {
    payments: 5,
    fiatMonthlySales: 3,
    fiatAnnualSales: 1,
    fiatPartial: 0,
    fiatUsd: 3 * 1.99 + 14.99,
    fluxDirectPayments: 1,
    fluxDirect: 30,
    fluxDirectUsd: 30 * 0.05,
  });
  assert.deepEqual(
    s.months.map((m) => [m.month, m.new.fiat, m.new.flux]),
    [
      ['2026-10', 3, 1],
      ['2026-11', 0, 0],
    ],
  );
  assert.equal(s.months.at(-1).partial, true);
});

test('stacked payments extend one period; a late payment starts a new one', () => {
  const payments = normalizePayments(
    [
      tx('s1', { day: 0, flux: 10, code: 'S' }),
      tx('s2', { day: 5, flux: 10, code: 'S' }), // early top-up → paid until day 60
      tx('s3', { day: 100, flux: 10, code: 'S' }), // after a gap → new period
    ],
    ctx,
  );
  const s = summarize(payments, { now: T0 + 59 * DAY, ...prices });
  assert.equal(s.users.active, 1);
  const later = summarize(payments, { now: T0 + 200 * DAY, ...prices });
  assert.equal(later.users.active, 0);
  assert.deepEqual(later.renewal.fluxMonthly, { renewed: 1, lapsed: 2 });
});

test('no FLUX price: FLUX MRR is unknown rather than zero', () => {
  const payments = normalizePayments([tx('f', { day: 0, flux: 10, code: 'F' })], ctx);
  const s = summarize(payments, { now: T0 + DAY, ...prices, fluxUsd: null });
  assert.equal(s.mrr.flux, null);
  assert.equal(s.toDate.fluxDirectUsd, null);
});

test('fluxUsdFromRates reads the Flux rates API shape', () => {
  const body = [
    [
      { code: 'BTC', rate: 1 },
      { code: 'USD', rate: 40000 },
    ],
    { FLUX: 1e-6, BTC: 1 },
    {},
  ];
  assert.ok(Math.abs(fluxUsdFromRates(body) - 0.04) < 1e-12);
  assert.equal(fluxUsdFromRates([[{ code: 'USD', rate: 40000 }], {}]), null);
  assert.equal(fluxUsdFromRates({ error: 'x' }), null);
  assert.equal(fluxUsdFromRates(null), null);
});
