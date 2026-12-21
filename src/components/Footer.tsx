import {WhatsAppSettings} from '../services/whatsappSettings';

interface FooterProps {
  settings: WhatsAppSettings;
  onNavigateAdmin: () => void;
}

export function Footer({settings, onNavigateAdmin}: FooterProps) {
  return (
    <footer className="bg-[#0B0D10] text-[#9CA3AF] border-t border-white/10 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-10 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 min-w-0">
          <p className="font-display text-sm font-bold tracking-[0.12em] uppercase text-white">
            Tesla Direct
          </p>
          <p className="text-xs text-[#7D8492] break-words">
            {settings.conciergeLabel} · WhatsApp Desk:{' '}
            <span className="font-mono">{settings.displayPhone}</span>
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs"
        >
          <a
            href="#models"
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors"
          >
            Models
          </a>
          <a
            href="#compare"
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors"
          >
            Compare
          </a>
          <a
            href="#inventory"
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors"
          >
            Inventory
          </a>
          <a
            href="#sourcing"
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors"
          >
            Sourcing
          </a>
          <a
            href="#track"
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors"
          >
            Track Order
          </a>
          <a
            href="#gallery"
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors"
          >
            Gallery
          </a>
          <a
            href="#concierge"
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors"
          >
            Test Drive
          </a>
          <a
            href="/admin"
            onClick={(e) => {
              e.preventDefault();
              onNavigateAdmin();
            }}
            className="min-h-[44px] md:min-h-0 inline-flex items-center hover:text-white transition-colors"
          >
            Admin
          </a>
        </nav>

        <p className="text-xs text-[#6B7280]">
          &copy; {new Date().getFullYear()} Tesla Direct Showroom.
        </p>
      </div>
    </footer>
  );
}
