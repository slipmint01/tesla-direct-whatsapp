import {MessageCircle} from 'lucide-react';
import {LanguageCode} from '../data/globalMarkets';
import {t} from '../data/translations';

interface TopBarProps {
  quickOrderUrl: string;
  language?: LanguageCode;
}

export function TopBar({quickOrderUrl, language = 'en'}: TopBarProps) {
  const copy = t(language);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-black/8 pt-[env(safe-area-inset-top)] transform-gpu">
      <div className="max-w-7xl mx-auto min-h-14 md:min-h-16 px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        <a
          href="#top"
          className="font-display text-sm sm:text-lg font-bold tracking-[0.08em] sm:tracking-[0.12em] uppercase text-[#111318] whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82127]"
        >
          Tesla Direct
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A4F59]"
        >
          <a
            href="#models"
            className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.models}
          </a>
          <a
            href="#compare"
            className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.compare}
          </a>
          <a
            href="#inventory"
            className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.inventory}
          </a>
          <a
            href="#sourcing"
            className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.sourcing}
          </a>
          <a
            href="#track"
            className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {copy.nav.track}
          </a>
        </nav>

        <div className="flex items-center shrink-0 min-w-0">
          <a
            href={quickOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] md:min-h-[40px] px-3 sm:px-4 py-2 rounded-lg bg-[#111318] hover:bg-[#232731] active:scale-[0.98] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82127]"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" aria-hidden="true" />
            <span className="max-w-[132px] sm:max-w-none truncate">{copy.nav.whatsappOrder}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
