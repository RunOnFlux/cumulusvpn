import type { QualityTone } from '@cumulusvpn/core';
import type { MessageKey } from './index';

/** Catalog key for a gateway quality tone (core's own English label is not shown). */
export function qualityKey(tone: QualityTone): MessageKey {
  switch (tone) {
    case 'excellent':
      return 'quality_excellent';
    case 'good':
      return 'quality_good';
    case 'fair':
      return 'quality_fair';
    case 'busy':
      return 'quality_busy';
  }
}
