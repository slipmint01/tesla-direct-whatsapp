import {MessageCircle} from 'lucide-react';
import {formatCurrency, TeslaModel} from '../data/teslaModels';

interface MobileStickyBarProps {
  activeModel: TeslaModel;
  quickOrderUrl: string;
}

export function MobileStickyBar({activeModel, quickOrderUrl}: MobileStickyBarProps) {
  const baseTrim = activeModel.trims[0];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-white/95 backdrop-blur-md border-t border-black/10 px-4 flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="font-display text-xs font-bold text-[#111318] truncate">
          Tesla {activeModel.name}
        </p>
        <p className="font-mono text-xs text-[#525866] tabular-nums">
          From {formatCurrency(baseTrim.cashPrice)}
        </p>
      </div>

      <a
        href={quickOrderUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="min-h-[44px] px-4 py-2 rounded-xl bg-[#15803D] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>Order on WhatsApp</span>
      </a>
    </div>
  );
}
