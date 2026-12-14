import {ArrowDownRight, MessageCircle} from 'lucide-react';
import {HERO_SHOWROOM_IMAGE} from '../data/teslaModels';
import {ShowroomImage} from './ShowroomImage';

interface HeroSectionProps {
  onConfigureClick: () => void;
}

const PROOF_METRICS = [
  {
    value: '402 mi',
    label: 'Max EPA Range',
    context: 'Model S Dual Motor',
  },
  {
    value: '1.99 s',
    label: '0–60 mph Acceleration',
    context: 'Model S Plaid Tri-Motor',
  },
  {
    value: '48 hr',
    label: 'Express Delivery',
    context: 'In-stock hub dispatch',
  },
  {
    value: '4.9 / 5',
    label: 'Verified Buyer Rating',
    context: '1,240+ direct deliveries',
  },
];

export function HeroSection({onConfigureClick}: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#0B0D10] text-white">
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 flex flex-col justify-center relative z-10">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A0A6B2] mb-4">
              Direct EV Showroom · Instant WhatsApp Concierge
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white headline-balance mb-5">
              Electric performance, ordered in one chat.
            </h1>

            <p className="text-[15px] sm:text-base leading-relaxed text-[#C7CCD6] max-w-md mb-8">
              Configure new and immediate-delivery Tesla vehicles with transparent cash or monthly
              pricing. Lock your VIN directly with a specialist on WhatsApp in under two minutes.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="button"
                onClick={onConfigureClick}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#E82127] hover:bg-[#CF1B20] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Configure &amp; Order on WhatsApp</span>
              </button>

              <a
                href="#inventory"
                className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#E2E5EC] hover:text-white inline-flex items-center justify-center sm:justify-start gap-1.5 underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Browse Ready Inventory</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] lg:min-h-[540px]">
            <ShowroomImage
              src={HERO_SHOWROOM_IMAGE}
              alt="Ultra Red Tesla Model S Plaid parked inside a minimalist dark architectural concrete showroom"
              fallbackTitle="Tesla Model S Plaid"
              priority
              className="w-full h-full object-cover object-center lg:h-full"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/20 to-transparent lg:bg-gradient-to-r lg:from-[#0B0D10] lg:via-[#0B0D10]/25 lg:to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Full-width 4-column quantitative proof strip directly below hero */}
      <div className="border-t border-white/10 bg-[#111419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {PROOF_METRICS.map((item) => (
              <div key={item.label} className="space-y-1">
                <dt className="text-xs font-medium text-[#9CA3AF]">{item.label}</dt>
                <dd className="font-mono text-xl sm:text-2xl font-semibold text-white tabular-nums tracking-tight">
                  {item.value}
                </dd>
                <dd className="text-xs text-[#7D8492]">{item.context}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
