import {WHATSAPP_DISPLAY_NUMBER} from '../data/teslaModels';

export function Footer() {
  return (
    <footer className="bg-[#0B0D10] text-[#9CA3AF] border-t border-white/10 pb-20 md:pb-10 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-display text-sm font-bold tracking-[0.12em] uppercase text-white">
            Tesla Direct
          </p>
          <p className="text-xs text-[#7D8492]">
            Independent EV Concierge &amp; Direct Delivery · WhatsApp Desk: {WHATSAPP_DISPLAY_NUMBER}
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs">
          <a href="#models" className="hover:text-white transition-colors">
            Models
          </a>
          <a href="#inventory" className="hover:text-white transition-colors">
            Ready Inventory
          </a>
          <a href="#delivery" className="hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#concierge" className="hover:text-white transition-colors">
            Test Drive
          </a>
        </nav>

        <p className="text-xs text-[#6B7280]">
          &copy; {new Date().getFullYear()} Tesla Direct Showroom.
        </p>
      </div>
    </footer>
  );
}
