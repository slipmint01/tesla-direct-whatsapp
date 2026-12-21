import {MessageCircle} from 'lucide-react';
import {CurrencyCode, formatConvertedPrice, LanguageCode} from '../data/globalMarkets';
import {t} from '../data/translations';
import {formatCurrency, TeslaModel} from '../data/teslaModels';

interface MobileStickyBarProps {
  activeModel: TeslaModel;
  quickOrderUrl: string;
  currency?: CurrencyCode;
  exchangeRates?: Record<CurrencyCode, number>;
  language?: LanguageCode;
}

export function MobileStickyBar({
  activeModel,
  quickOrderUrl,
  currency = 'USD',
  exchangeRates,
  language = 'en',
}: MobileStickyBarProps) {
  const baseTrim = activeModel.trims[0];
  const copy = t(language);
  const priceText =
    currency === 'USD'
      ? formatCurrency(baseTrim.cashPrice)
      : formatConvertedPrice(baseTrim.cashPrice, currency, exchangeRates);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-black/10 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-2.5 transform-gpu">
      <div className="min-w-0">
        <p className="font-display text-xs font-bold text-[#111318] truncate">
          Tesla {activeModel.name}
        </p>
        <p className="font-mono text-xs text-[#525866] tabular-nums truncate">
          From {priceText}
        </p>
      </div>

      <a
        href={quickOrderUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[44px] px-3.5 sm:px-4 py-2 rounded-xl bg-[#15803D] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="max-w-[140px] truncate">{copy.configurator.orderBtn}</span>
      </a>
    </div>
  );
}
