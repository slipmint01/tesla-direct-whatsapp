import {FormEvent, useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {generateOrderRef, OrderDraft, TESLA_MODELS} from '../data/teslaModels';

interface ConciergeProcessSectionProps {
  onSubmitTestDrive: (order: OrderDraft) => void;
}

const PROCESS_STEPS = [
  {
    step: '01. Lock Your Configuration',
    description:
      'Choose a custom build or an in-stock VIN with verified odometer readings and transparent out-the-door numbers.',
  },
  {
    step: '02. One-Tap WhatsApp Brief',
    description:
      'Send your pre-filled vehicle spec to a dedicated EV specialist. Trade-in valuations and financing approvals happen in the same thread.',
  },
  {
    step: '03. Home Delivery in 48 Hours',
    description:
      'Sign digital title paperwork from your phone and receive enclosed carrier or hub pickup delivery with full charging walkthrough.',
  },
];

const VERIFIED_TESTIMONIALS = [
  {
    quote:
      'I sent my Model Y Long Range spec over WhatsApp at 9:15 AM, finalized my trade-in valuation before lunch, and took delivery at my driveway in Austin 44 hours later.',
    author: 'Daniela Reyes',
    role: 'Principal Architect, Studio Reyes · Model Y Long Range AWD',
  },
  {
    quote:
      'Zero dealership back-and-forth. Our concierge confirmed the exact Ultra Red Model S Plaid stock unit in real time and arranged enclosed transport straight to Scottsdale.',
    author: 'Marcus Vance',
    role: 'Managing Partner, Vance Capital · Model S Plaid',
  },
];

export function ConciergeProcessSection({onSubmitTestDrive}: ConciergeProcessSectionProps) {
  const [modelId, setModelId] = useState(TESLA_MODELS[1].id);
  const [buyerName, setBuyerName] = useState('');
  const [city, setCity] = useState('');
  const [slot, setSlot] = useState('Tomorrow · Morning (9am–12pm)');
  const [formError, setFormError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (buyerName.trim().length < 2 || city.trim().length < 2) {
      setFormError('Please provide both your name and city to schedule via WhatsApp.');
      return;
    }

    setFormError(null);
    const chosenModel = TESLA_MODELS.find((m) => m.id === modelId) ?? TESLA_MODELS[0];
    onSubmitTestDrive({
      referenceId: generateOrderRef(),
      source: 'test-drive',
      modelName: chosenModel.name,
      trimName: chosenModel.trims[0].name,
      paintName: chosenModel.paints[0].name,
      interiorName: chosenModel.interiors[0].name,
      paymentMode: 'Finance (72 mo)',
      totalPrice: chosenModel.trims[0].cashPrice,
      monthlyEst: chosenModel.trims[0].monthlyEst,
      buyerName: buyerName.trim(),
      deliveryCity: city.trim(),
      scheduledSlot: slot,
    });
  }

  return (
    <>
      {/* 03. Delivery & Social Proof Section */}
      <section id="delivery" className="py-12 sm:py-16 lg:py-20 bg-[#F7F7F8] border-t border-black/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-[#5A606D] mb-2">
              03. WhatsApp Direct Workflow
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] headline-balance">
              From configuration to your driveway without showroom friction
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-black/8 p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#111318] mb-2.5">
                    {item.step}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#525866]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Adjacent Buyer Testimonials */}
          <div className="grid md:grid-cols-2 gap-6 pt-2">
            {VERIFIED_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.author}
                className="bg-white rounded-2xl border border-black/8 p-6 flex flex-col justify-between gap-4"
              >
                <p className="text-[15px] leading-relaxed text-[#1E222B]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="text-xs text-[#5A606D] pt-3 border-t border-black/6">
                  <span className="font-semibold text-[#111318]">{item.author}</span> ·{' '}
                  <span>{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Concierge Test Drive & Direct Lead Form */}
      <section id="concierge" className="py-12 sm:py-16 lg:py-20 bg-[#0B0D10] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
              04. Private Concierge &amp; Test Drive
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white headline-balance">
              Want to drive one before reserving?
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#C7CCD6] max-w-lg">
              Request a 30-minute unaccompanied test drive from your nearest hub or ask a live EV
              specialist about federal tax credit eligibility and trade-in numbers on WhatsApp.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-6 bg-[#14171D] rounded-2xl border border-white/10 p-5 sm:p-7 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="td-model" className="block text-xs font-medium text-[#C7CCD6] mb-1">
                  Model Interest
                </label>
                <select
                  id="td-model"
                  value={modelId}
                  onChange={(e) => setModelId(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B0D10] text-sm text-white focus:outline-none focus:border-white"
                >
                  {TESLA_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      Tesla {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="td-slot" className="block text-xs font-medium text-[#C7CCD6] mb-1">
                  Preferred Window
                </label>
                <select
                  id="td-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B0D10] text-sm text-white focus:outline-none focus:border-white"
                >
                  <option>Tomorrow · Morning (9am–12pm)</option>
                  <option>Tomorrow · Afternoon (1pm–5pm)</option>
                  <option>This Weekend · Private Hub Tour</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="td-name" className="block text-xs font-medium text-[#C7CCD6] mb-1">
                  Your Name
                </label>
                <input
                  id="td-name"
                  type="text"
                  value={buyerName}
                  onChange={(e) => {
                    setBuyerName(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="Jordan Lee"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B0D10] text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label htmlFor="td-city" className="block text-xs font-medium text-[#C7CCD6] mb-1">
                  City
                </label>
                <input
                  id="td-city"
                  type="text"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="San Francisco, CA"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B0D10] text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-white"
                />
              </div>
            </div>

            {formError && <p className="text-xs text-[#FCA5A5]">{formError}</p>}

            <button
              type="submit"
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Book Test Drive via WhatsApp</span>
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
