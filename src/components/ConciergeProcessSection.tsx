import {FormEvent, useState} from 'react';
import {Check, ExternalLink, MessageCircle} from 'lucide-react';
import {
  CountryCode,
  CurrencyCode,
  formatConvertedPrice,
  getCountryByCode,
  LanguageCode,
  SUPPORTED_COUNTRIES,
  SUPPORTED_LANGUAGES,
} from '../data/globalMarkets';
import {
  buildSmartWhatsAppUrl,
  generateOrderRef,
  TESLA_MODELS,
} from '../data/teslaModels';
import {
  createCustomerEnquiry,
  DEFAULT_GLOBAL_CONFIG,
  GlobalConfig,
  recordWhatsAppClick,
  resolveRegionalWhatsApp,
} from '../services/globalPlatformService';
import {ModelGuideKey, WhatsAppSettings} from '../services/whatsappSettings';

interface ConciergeProcessSectionProps {
  settings: WhatsAppSettings;
  country?: CountryCode;
  currency?: CurrencyCode;
  language?: LanguageCode;
  globalConfig?: GlobalConfig;
}

const PROCESS_STEPS = [
  {
    step: '01. Lock Your Configuration',
    description:
      'Choose a custom build or an in-stock VIN with verified odometer readings and transparent out-the-door numbers.',
  },
  {
    step: '02. Direct WhatsApp Order',
    description:
      'Clicking Order opens WhatsApp directly with your selected Tesla configuration and exact steps to claim your allocation.',
  },
  {
    step: '03. Home Delivery or Port Dispatch',
    description:
      'Sign digital title paperwork remotely and receive local hub delivery or insured international shipping with full charging guidance.',
  },
];

const VERIFIED_TESTIMONIALS = [
  {
    quote:
      'I clicked Order on the Model Y Long Range, sent the pre-filled spec on WhatsApp at 9:15 AM, finalized my trade-in before lunch, and took delivery in Austin 44 hours later.',
    author: 'Daniela Reyes',
    role: 'Principal Architect, Studio Reyes · Model Y Long Range AWD',
  },
  {
    quote:
      'Zero dealership back-and-forth. Our advisor confirmed the exact Ultra Red Model S Plaid stock unit in real time and arranged enclosed transport straight to Scottsdale.',
    author: 'Marcus Vance',
    role: 'Managing Partner, Vance Capital · Model S Plaid',
  },
];

export function ConciergeProcessSection({
  settings,
  country = 'US',
  currency = 'USD',
  language = 'en',
  globalConfig = DEFAULT_GLOBAL_CONFIG,
}: ConciergeProcessSectionProps) {
  const [modelId, setModelId] = useState<ModelGuideKey>(TESLA_MODELS[1].id);
  const [tdCountry, setTdCountry] = useState<CountryCode>(country);
  const [buyerName, setBuyerName] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [city, setCity] = useState('');
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [slot, setSlot] = useState('Morning (9am–12pm)');
  const [submitting, setSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState<{
    referenceId: string;
    verificationCode: string;
    whatsappUrl: string;
  } | null>(null);

  const chosenModel = TESLA_MODELS.find((m) => m.id === modelId) ?? TESLA_MODELS[0];
  const destInfo = getCountryByCode(tdCountry);
  const languageInfo = SUPPORTED_LANGUAGES.find((l) => l.code === language) ?? SUPPORTED_LANGUAGES[0];
  const regionalDesk = resolveRegionalWhatsApp(tdCountry, globalConfig, settings);
  const convertedPrice =
    currency === 'USD'
      ? undefined
      : formatConvertedPrice(chosenModel.trims[0].cashPrice, currency, globalConfig.exchangeRates);

  function buildTestDriveUrl(refId: string) {
    return buildSmartWhatsAppUrl(
      {
        referenceId: refId,
        source: 'test-drive',
        modelId: chosenModel.id,
        modelName: chosenModel.name,
        trimName: chosenModel.trims[0].name,
        paintName: chosenModel.paints[0].name,
        interiorName: chosenModel.interiors[0].name,
        paymentMode: 'Finance (72 mo)',
        totalPrice: chosenModel.trims[0].cashPrice,
        monthlyEst: chosenModel.trims[0].monthlyEst,
        buyerName: buyerName.trim() || 'Prospective Buyer',
        deliveryCity: city.trim() || destInfo.name,
        scheduledSlot: `${preferredDate} · ${slot}`,
      },
      settings,
      {
        destinationCountryName: destInfo.name,
        languageLabel: languageInfo.nativeName,
        currencyCode: currency,
        convertedPriceLabel: convertedPrice,
        modelYear: 2026,
        vehicleCondition: 'Test Drive Vehicle',
        purchasePreference: 'Test Drive Enquiry',
        originPreference: destInfo.isDirectMarket ? destInfo.name : 'Nearest Regional Hub',
        recipientDigits: regionalDesk.digits,
        recipientDeskName: regionalDesk.deskName,
        regionalGuideNote: regionalDesk.guideNote,
      }
    );
  }

  const instantWhatsappUrl = buildTestDriveUrl(generateOrderRef());

  async function handleBookTestDrive(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    const refId = generateOrderRef();
    const whatsappUrl = buildTestDriveUrl(refId);
    recordWhatsAppClick(chosenModel.id, tdCountry, 'test-drive');

    try {
      const created = await createCustomerEnquiry({
        referenceId: refId,
        pathway: 'test-drive',
        modelId: chosenModel.id,
        modelName: chosenModel.name,
        modelYear: 2026,
        trimName: chosenModel.trims[0].name,
        paintName: chosenModel.paints[0].name,
        interiorName: chosenModel.interiors[0].name,
        condition: 'New',
        originMarket: destInfo.name,
        destinationCountry: destInfo.name,
        region: destInfo.region,
        currency,
        language,
        customerName: buyerName.trim() || 'Prospective Buyer',
        customerContact: contactInput.trim() || 'WhatsApp Direct',
        deliveryCity: city.trim() || destInfo.name,
        notes: `Test drive requested for ${preferredDate} (${slot})`,
      });
      setBookingResult({
        referenceId: created.referenceId,
        verificationCode: created.verificationCode,
        whatsappUrl: buildTestDriveUrl(created.referenceId),
      });
    } catch {
      setBookingResult({
        referenceId: refId,
        verificationCode: 'WHATSAPP',
        whatsappUrl,
      });
    } finally {
      setSubmitting(false);
    }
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
          <div className="min-w-0 lg:col-span-6 space-y-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
              04. Private Concierge &amp; Test Drive
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white headline-balance">
              Want to drive one before reserving?
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#C7CCD6] max-w-lg">
              Request a 30-minute unaccompanied test drive from your nearest hub or message{' '}
              <span className="font-mono text-white">{regionalDesk.displayPhone}</span> ({regionalDesk.deskName})
              directly on WhatsApp for trade-in numbers and delivery timelines.
            </p>
          </div>

          <form
            onSubmit={handleBookTestDrive}
            className="min-w-0 lg:col-span-6 bg-[#14171D] rounded-2xl border border-white/10 p-4 sm:p-7 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="td-country" className="block text-xs font-medium text-[#C7CCD6] mb-1">
                  Country / Market
                </label>
                <select
                  id="td-country"
                  value={tdCountry}
                  onChange={(e) => setTdCountry(e.target.value as CountryCode)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B0D10] text-sm text-white focus:outline-none focus:border-white"
                >
                  {SUPPORTED_COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="td-model" className="block text-xs font-medium text-[#C7CCD6] mb-1">
                  Model Interest
                </label>
                <select
                  id="td-model"
                  value={modelId}
                  onChange={(e) => setModelId(e.target.value as ModelGuideKey)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B0D10] text-sm text-white focus:outline-none focus:border-white"
                >
                  {TESLA_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      Tesla {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="td-date" className="block text-xs font-medium text-[#C7CCD6] mb-1">
                  Preferred Date
                </label>
                <input
                  id="td-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B0D10] text-sm text-white focus:outline-none focus:border-white"
                />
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
                  <option>Morning (9am–12pm)</option>
                  <option>Afternoon (1pm–5pm)</option>
                  <option>Weekend Private Hub Tour</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3.5">
              <div>
                <label htmlFor="td-name" className="block text-xs font-medium text-[#C7CCD6] mb-1">
                  Your Name
                </label>
                <input
                  id="td-name"
                  type="text"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Jordan Lee"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B0D10] text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label htmlFor="td-city" className="block text-xs font-medium text-[#C7CCD6] mb-1">
                  Location / City
                </label>
                <input
                  id="td-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="London / Zurich / Austin"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B0D10] text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label htmlFor="td-contact" className="block text-xs font-medium text-[#C7CCD6] mb-1">
                  WhatsApp / Email
                </label>
                <input
                  id="td-contact"
                  type="text"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="+44 7700 900123"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-white/15 bg-[#0B0D10] text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:border-white"
                />
              </div>
            </div>

            {bookingResult && (
              <div className="rounded-xl bg-[#166534]/30 border border-[#22C55E]/40 p-3.5 text-xs space-y-1.5">
                <p className="font-semibold text-white inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#4ADE80]" aria-hidden="true" />
                  <span>
                    Test Drive Logged · Ref{' '}
                    <span className="font-mono">{bookingResult.referenceId}</span> · PIN{' '}
                    <span className="font-mono">{bookingResult.verificationCode}</span>
                  </span>
                </p>
                <a
                  href={bookingResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#4ADE80] underline"
                >
                  <span>Open WhatsApp confirmation with {regionalDesk.deskName}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white hover:bg-[#E5E7EB] text-[#111318] text-sm font-semibold transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Logging Request...' : 'Request Test Drive'}
              </button>

              <a
                href={instantWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => recordWhatsAppClick(chosenModel.id, tdCountry, 'test-drive')}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
