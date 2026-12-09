/**
 * The wrapper's load-bearing contract: finishTransaction (= Android ack)
 * happens ONLY after the bridge accepts a receipt, pending purchases are
 * neither verified nor finished, and reconcile() repairs unfinished
 * transactions on a later launch.
 */
import { Platform } from 'react-native';
import * as iapLib from 'react-native-iap';
import { annualSaving, startIapSession, verifyAndFinish } from './iap';
import { UserFacingError, toUiError } from '../i18n/errors';

const mock = iapLib as unknown as {
  __firePurchase: (p: object) => void;
  __fireError: (e: object) => void;
  __reset: () => void;
  fetchProducts: jest.Mock;
  finishTransaction: jest.Mock;
  getAvailablePurchases: jest.Mock;
  requestPurchase: jest.Mock;
};

const CODE = '2RkUfDC55GMndKreXqK7Jruu8Snx';

const purchase = (over: object = {}): object => ({
  productId: 'premium',
  purchaseState: 'purchased',
  purchaseToken: 'tok-1',
  isAutoRenewing: true,
  transactionDate: 1,
  ...over,
});

/** Bridge accept/reject via global fetch. */
function mockBridge(accepted: boolean): jest.Mock {
  const f = jest.fn(async () => ({
    json: async () => ({
      status: 'success',
      data: { accepted, months: 1, state: 'pending', test: false },
    }),
  }));
  (globalThis as { fetch?: unknown }).fetch = f;
  return f;
}

// Drain the macrotask queue twice — the listener path chains several awaits
// (fetch → json → finishTransaction) before the callback fires.
const flush = async (): Promise<void> => {
  await new Promise<void>((r) => setTimeout(() => r(), 0));
  await new Promise<void>((r) => setTimeout(() => r(), 0));
};

beforeEach(() => {
  mock.__reset();
  Platform.OS = 'android';
});

describe('verifyAndFinish', () => {
  it('finishes (acknowledges) ONLY after the bridge accepted', async () => {
    const f = mockBridge(true);
    const res = await verifyAndFinish(purchase() as never, CODE);
    expect(res).toEqual({ ok: true, pending: false });
    expect(f).toHaveBeenCalledTimes(1);
    expect(mock.finishTransaction).toHaveBeenCalledTimes(1);
    // Ordering: verify hit the network before finish touched the store.
    expect(f.mock.invocationCallOrder[0]!).toBeLessThan(
      mock.finishTransaction.mock.invocationCallOrder[0]!,
    );
  });

  it('does NOT finish when the bridge rejects', async () => {
    mockBridge(false);
    const res = await verifyAndFinish(purchase() as never, CODE);
    expect(res.ok).toBe(false);
    expect(mock.finishTransaction).not.toHaveBeenCalled();
  });

  it('leaves PENDING purchases untouched (no verify, no ack)', async () => {
    const f = mockBridge(true);
    const res = await verifyAndFinish(purchase({ purchaseState: 'pending' }) as never, CODE);
    expect(res).toEqual({ ok: false, pending: true });
    expect(f).not.toHaveBeenCalled();
    expect(mock.finishTransaction).not.toHaveBeenCalled();
  });

  it('propagates bridge outages without finishing (retry later)', async () => {
    (globalThis as { fetch?: unknown }).fetch = jest.fn(async () => {
      throw new Error('offline');
    });
    await expect(verifyAndFinish(purchase() as never, CODE)).rejects.toThrow('offline');
    expect(mock.finishTransaction).not.toHaveBeenCalled();
  });
});

describe('startIapSession', () => {
  it('reports a rejected receipt with its own sentence, not the generic purchase failure', async () => {
    mockBridge(false);
    const onError = jest.fn();
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError,
    });
    mock.__firePurchase(purchase());
    await flush();
    const err = onError.mock.calls[0]?.[0];
    expect(err).toBeInstanceOf(UserFacingError);
    // Logs and iap consumers that read the text still see the English.
    expect(err.message).toBe('Purchase could not be verified. It will be retried automatically.');
    expect(toUiError(err, 'error_purchase_failed')).toEqual({ key: 'error_purchase_unverified' });
    session.dispose();
  });

  it('reports an unreachable bridge with its own sentence, which says the purchase is safe', async () => {
    (globalThis as { fetch?: unknown }).fetch = jest.fn(async () => {
      throw new Error('offline');
    });
    const onError = jest.fn();
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError,
    });
    mock.__firePurchase(purchase());
    await flush();
    const err = onError.mock.calls[0]?.[0];
    expect(err).toBeInstanceOf(UserFacingError);
    expect(err.message).toBe(
      'Could not reach the activation service. Your purchase is safe; we will retry.',
    );
    expect(toUiError(err, 'error_purchase_failed')).toEqual({
      key: 'error_activation_unreachable',
    });
    session.dispose();
  });

  it('keeps a raw store error raw, so it shows under the generic purchase failure', async () => {
    mockBridge(true);
    const onError = jest.fn();
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError,
    });
    mock.__fireError({ code: 'service-error', message: 'Play is down' });
    expect(toUiError(onError.mock.calls[0]?.[0], 'error_purchase_failed')).toEqual({
      key: 'error_purchase_failed',
      detail: 'Play is down',
    });
    session.dispose();
  });

  it('reports a cancelled store sheet as cancelled, not as an error', async () => {
    // requestPurchase resolves when the sheet OPENS; closing it without buying
    // must reset the UI, or "Opening store…" never goes away.
    mockBridge(true);
    const cancelled = jest.fn();
    const onError = jest.fn();
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: cancelled,
      onError,
    });
    mock.__fireError({ code: 'user-cancelled', message: 'User cancelled' });
    expect(cancelled).toHaveBeenCalledTimes(1);
    expect(onError).not.toHaveBeenCalled();
    mock.__fireError({ code: 'service-error', message: 'Play is down' });
    expect(onError).toHaveBeenCalledWith('Play is down');
    session.dispose();
  });

  it('routes listener purchases through verify-then-finish and reports up', async () => {
    mockBridge(true);
    const verified = jest.fn();
    const session = await startIapSession(CODE, {
      onVerified: verified,
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    mock.__firePurchase(purchase());
    await flush();
    expect(verified).toHaveBeenCalledTimes(1);
    expect(mock.finishTransaction).toHaveBeenCalledTimes(1);
    session.dispose();
  });

  it('reports pending purchases without verifying', async () => {
    const f = mockBridge(true);
    const pending = jest.fn();
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: pending,
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    mock.__firePurchase(purchase({ purchaseState: 'pending' }));
    await flush();
    expect(pending).toHaveBeenCalledTimes(1);
    expect(f).not.toHaveBeenCalled();
    session.dispose();
  });

  it('reconcile() re-verifies and finishes what the store still holds', async () => {
    mockBridge(true);
    mock.getAvailablePurchases.mockResolvedValue([
      purchase({ purchaseToken: 'held-1' }),
      purchase({ purchaseToken: 'held-2' }),
    ]);
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    const r = await session.reconcile(CODE);
    expect(r.any).toBe(true);
    expect(r.holdsSubscription).toBe(true);
    expect(mock.finishTransaction).toHaveBeenCalledTimes(2);
    session.dispose();
  });

  it('reconcile() finds nothing when the store holds nothing', async () => {
    mockBridge(true);
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    expect(await session.reconcile(CODE)).toEqual({
      any: false,
      elsewhere: [],
      holdsSubscription: false,
      autoRenewing: false,
    });
    session.dispose();
  });

  it('reconcile() reports the store state BEFORE any bridge call', async () => {
    // The plan screen must not wait on network round trips to show
    // "cancelled" — the store answer goes out first.
    const f = mockBridge(true);
    mock.getAvailablePurchases.mockResolvedValue([purchase({ isAutoRenewing: false })]);
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    const seen: string[] = [];
    const onHoldings = jest.fn((st: string) => {
      seen.push(`${st}@${f.mock.calls.length}`);
    });
    await session.reconcile(CODE, onHoldings);
    expect(seen).toEqual(['cancelled@0']);
    expect(f).toHaveBeenCalled();
    session.dispose();
  });

  it('reconcile() tells a cancelled subscription from a renewing one', async () => {
    // A cancelled subscription is still listed until its paid period ends —
    // the plan card must not keep saying "Renews automatically".
    mockBridge(true);
    mock.getAvailablePurchases.mockResolvedValue([purchase({ isAutoRenewing: false })]);
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    const r = await session.reconcile(CODE);
    expect(r.holdsSubscription).toBe(true);
    expect(r.autoRenewing).toBe(false);
    session.dispose();
  });

  it('reconcile() reports — never takes — a subscription owned by another identity', async () => {
    (globalThis as { fetch?: unknown }).fetch = jest.fn(async () => ({
      json: async () => ({
        status: 'error',
        data: { code: '409', name: 'owned_by_other_device', message: 'owned by another device' },
      }),
    }));
    mock.getAvailablePurchases.mockResolvedValue([purchase({ purchaseToken: 'other-1' })]);
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    const r = await session.reconcile(CODE);
    expect(r.any).toBe(false);
    expect(r.elsewhere).toHaveLength(1);
    expect(r.holdsSubscription).toBe(true);
    expect(mock.finishTransaction).not.toHaveBeenCalled();
    session.dispose();
  });

  it('transfer() asks the bridge to move it, then finishes', async () => {
    const f = mockBridge(true);
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    expect(await session.transfer([purchase({ purchaseToken: 'other-1' }) as never], CODE)).toBe(
      true,
    );
    const [url, init] = f.mock.calls[0] as unknown as [string, { body: string }];
    expect(url).toContain('/v1/google/claim');
    expect(JSON.parse(init.body)).toMatchObject({ purchase_token: 'other-1', transfer: true });
    expect(mock.finishTransaction).toHaveBeenCalledTimes(1);
    session.dispose();
  });

  /** Real v16 Android product shape: subscriptionOffers with *Android-suffixed fields. */
  const androidProduct = {
    id: 'premium',
    platform: 'android',
    type: 'subs',
    subscriptionOffers: [
      {
        basePlanIdAndroid: 'premium-monthly',
        offerTokenAndroid: 'offer-tok-monthly',
        pricingPhasesAndroid: {
          pricingPhaseList: [{ formattedPrice: '$1.99', priceAmountMicros: '1990000' }],
        },
      },
      {
        basePlanIdAndroid: 'premium-annual',
        offerTokenAndroid: 'offer-tok-annual',
        pricingPhasesAndroid: {
          pricingPhaseList: [{ formattedPrice: '$14.99', priceAmountMicros: '14990000' }],
        },
      },
    ],
  };

  it('sends the payment code + the selected base plan offer token on Android', async () => {
    mockBridge(true);
    mock.fetchProducts.mockResolvedValue([androidProduct]);
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    await session.purchase('monthly', CODE);
    const arg = mock.requestPurchase.mock.calls[0]![0] as {
      type: string;
      request: {
        google: {
          obfuscatedAccountId: string;
          skus: string[];
          subscriptionOffers?: { sku: string; offerToken: string }[];
        };
      };
    };
    expect(arg.type).toBe('subs');
    expect(arg.request.google.obfuscatedAccountId).toBe(CODE);
    expect(arg.request.google.skus).toEqual(['premium']);
    // The base-plan choice MUST reach Play Billing as an offer token —
    // without it the user's monthly/annual selection is ignored.
    expect(arg.request.google.subscriptionOffers).toEqual([
      { sku: 'premium', offerToken: 'offer-tok-monthly' },
    ]);
    session.dispose();
  });

  it('refuses an Android purchase when no offer matches the chosen base plan', async () => {
    // Auto-selection by the billing layer could subscribe the user to the
    // WRONG plan — failing the purchase start is the safe behavior.
    mockBridge(true);
    mock.fetchProducts.mockResolvedValue([{ ...androidProduct, subscriptionOffers: [] }]);
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    await expect(session.purchase('annual', CODE)).rejects.toThrow('no Play offer');
    expect(mock.requestPurchase).not.toHaveBeenCalled();
    session.dispose();
  });

  it('resolves store-localized Android prices from subscriptionOffers pricing phases', async () => {
    mockBridge(true);
    mock.fetchProducts.mockResolvedValue([androidProduct]);
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    // $14.99 vs 12 × $1.99 = $23.88 → 37% saved, from the store's own numbers.
    expect(session.prices).toEqual({ monthly: '$1.99', annual: '$14.99', annualSavingPct: 37 });
    session.dispose();
  });

  it('stamps the derived appAccountToken on iOS purchases', async () => {
    Platform.OS = 'ios';
    mockBridge(true);
    const session = await startIapSession(CODE, {
      onVerified: jest.fn(),
      onPending: jest.fn(),
      onCancelled: jest.fn(),
      onError: jest.fn(),
    });
    await session.purchase('annual', CODE);
    const arg = mock.requestPurchase.mock.calls[0]![0] as {
      request: { apple: { sku: string; appAccountToken: string } };
    };
    expect(arg.request.apple.sku).toBe('cvpn.premium.annual');
    // Shared cross-package vector (see core-ts paymentCode.test.ts).
    expect(arg.request.apple.appAccountToken).toBe('d47c7e4b-c0f7-421c-a429-72ad6e9ecaf3');
    session.dispose();
  });
});

describe('annualSaving', () => {
  it('is the whole-percent saving against twelve monthly payments', () => {
    expect(annualSaving(1.99, 14.99)).toBe(37);
    expect(annualSaving(4.99, 47.88)).toBe(20);
  });

  it('is null when a price is missing or there is no saving', () => {
    expect(annualSaving(null, 14.99)).toBeNull();
    expect(annualSaving(1.99, null)).toBeNull();
    expect(annualSaving(1.99, 23.88)).toBeNull();
    expect(annualSaving(1.99, 30)).toBeNull();
    expect(annualSaving(0, 14.99)).toBeNull();
  });
});
