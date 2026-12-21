import {WhatsAppSettings} from '../services/whatsappSettings';

interface FooterProps {
  settings: WhatsAppSettings;
  onNavigateAdmin: () => void;
}

export function Footer({settings, onNavigateAdmin}: FooterProps) {
  return (
    <footer className="bg-[#0B0D10] text-[#9CA3AF] border-t border-white/10 pb-20 md:pb-10 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-display text-sm font-bold tracking-[0.12em] uppercase text-white">
            Tesla Direct
          </p>
          <p className="text-xs text-[#7D8492]">
            {settings.conciergeLabel} · WhatsApp Desk:{' '}
            <span className="font-mono">{settings.displayPhone}</span>
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs">
          <a href="#models" className="hover:text-white transition-colors">
            Models
          </a>
          <a href="#compare" className="hover:text-white transition-colors">
            Compare
          </a>
          <a href="#inventory" className="hover:text-white transition-colors">
            Inventory
          </a>
          <a href="#sourcing" className="hover:text-white transition-colors">
            Sourcing
          </a>
          <a href="#track" className="hover:text-white transition-colors">
            Track Order
          </a>
          <a href="#concierge" className="hover:text-white transition-colors">
            Test Drive
          </a>
          <a
            href="/admin"
            onClick={(e) => {
              e.preventDefault();
              onNavigateAdmin();
            }}
            className="hover:text-white transition-colors"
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
