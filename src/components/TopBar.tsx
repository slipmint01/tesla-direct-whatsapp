import {MessageCircle} from 'lucide-react';

interface TopBarProps {
  onQuickOrderClick: () => void;
}

export function TopBar({onQuickOrderClick}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#FFFFFF]/90 backdrop-blur-md border-b border-black/8">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-bold tracking-[0.12em] uppercase text-[#111318] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E82127]"
        >
          Tesla Direct
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4F59]"
        >
          <a
            href="#models"
            className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Models
          </a>
          <a
            href="#inventory"
            className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Inventory
          </a>
          <a
            href="#delivery"
            className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Delivery
          </a>
          <a
            href="#concierge"
            className="hover:text-[#111318] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Concierge
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onQuickOrderClick}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#111318] hover:bg-[#232731] active:scale-[0.98] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E82127]"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" aria-hidden="true" />
            <span>WhatsApp Order</span>
          </button>
        </div>
      </div>
    </header>
  );
}
