import {FormEvent, useState} from 'react';
import {MessageCircle, Search} from 'lucide-react';
import {
  CountryCode,
  LanguageCode,
  ORDER_STATUS_PIPELINE,
} from '../data/globalMarkets';
import {t} from '../data/translations';
import {
  GlobalConfig,
  lookupOrderTracking,
  OrderTrackingRecord,
  resolveRegionalWhatsApp,
} from '../services/globalPlatformService';
import {WhatsAppSettings} from '../services/whatsappSettings';

interface OrderTrackingSectionProps {
  country: CountryCode;
  language: LanguageCode;
  settings: WhatsAppSettings;
  globalConfig: GlobalConfig;
}

export function OrderTrackingSection({
  country,
  language,
  settings,
  globalConfig,
}: OrderTrackingSectionProps) {
  const copy = t(language);
  const [referenceInput, setReferenceInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OrderTrackingRecord | null>(null);
  const [notFound, setNotFound] = useState(false);

  const regionalDesk = resolveRegionalWhatsApp(country, globalConfig, settings);

  async function handleLookup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotFound(false);
    setResult(null);

    if (referenceInput.trim().length < 6 || pinInput.trim().length < 6) {
      setNotFound(true);
      return;
    }

    setLoading(true);
    try {
      const record = await lookupOrderTracking(referenceInput, pinInput);
      if (!record) {
        setNotFound(true);
      } else {
        setResult(record);
      }
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }

  const activeStepIndex = result ? ORDER_STATUS_PIPELINE.indexOf(result.status) : -1;

  const supportUrl = `https://wa.me/${regionalDesk.digits}?text=${encodeURIComponent(
    `Hello ${regionalDesk.deskName}, I would like an update on my order reference ${
      result?.referenceId || referenceInput.trim() || '(Ref)'
    }.`
  )}`;

  return (
    <section id="track" className="py-12 sm:py-16 lg:py-20 bg-white border-t border-black/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-wider text-[#5A606D] mb-2">
            {copy.tracking.kicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] headline-balance">
            {copy.tracking.title}
          </h2>
          <p className="text-sm text-[#525866] mt-2">{copy.tracking.subtitle}</p>
        </div>

        <form
          onSubmit={handleLookup}
          className="bg-[#FAFAFB] rounded-2xl border border-black/8 p-5 sm:p-6 grid sm:grid-cols-12 gap-3.5 items-end"
        >
          <div className="sm:col-span-5">
            <label htmlFor="trk-ref" className="block text-xs font-medium text-[#373B45] mb-1">
              Order / Enquiry Reference
            </label>
            <input
              id="trk-ref"
              type="text"
              value={referenceInput}
              onChange={(e) => setReferenceInput(e.target.value)}
              placeholder={copy.tracking.refPlaceholder}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-white font-mono text-sm text-[#111318]"
            />
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="trk-pin" className="block text-xs font-medium text-[#373B45] mb-1">
              6-Character Verification PIN
            </label>
            <input
              id="trk-pin"
              type="text"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder={copy.tracking.pinPlaceholder}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-white font-mono text-sm uppercase text-[#111318]"
            />
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-[#111318] hover:bg-[#232731] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>{loading ? 'Checking...' : copy.tracking.checkStatus}</span>
            </button>
          </div>
        </form>

        {notFound && (
          <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5">
            {copy.tracking.notFound}
          </p>
        )}

        {result && (
          <div className="bg-[#FAFAFB] rounded-2xl border border-black/8 p-5 sm:p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/8">
              <div>
                <p className="font-mono text-xs font-semibold text-[#525866]">
                  {result.referenceId}
                </p>
                <h3 className="font-display text-xl font-bold text-[#111318]">
                  Tesla {result.modelName} · {result.trimName}
                </h3>
                <p className="text-xs text-[#5A606D] mt-1">
                  {result.originMarket} → {result.destinationCountry}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="sm:text-right">
                  <p className="text-xs text-[#646A78]">Current Status</p>
                  <p className="font-display text-sm font-bold text-[#15803D]">{result.status}</p>
                </div>
                <a
                  href={supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] sm:min-h-[40px] px-3.5 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ask Concierge</span>
                </a>
              </div>
            </div>

            <p className="text-sm text-[#373B45] bg-white rounded-xl border border-black/6 p-4">
              <span className="font-semibold text-[#111318]">Latest Update:</span>{' '}
              {result.deliveryUpdate}
            </p>

            <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
              {ORDER_STATUS_PIPELINE.map((stepName, index) => {
                const completed = index <= activeStepIndex;
                const isCurrent = index === activeStepIndex;
                return (
                  <li
                    key={stepName}
                    className={`rounded-xl border p-3 ${
                      isCurrent
                        ? 'border-[#15803D] bg-[#F0FDF4] text-[#166534] font-semibold'
                        : completed
                        ? 'border-[#111318]/20 bg-white text-[#111318]'
                        : 'border-black/8 bg-white/50 text-[#8B919E]'
                    }`}
                  >
                    <span className="font-mono text-[11px] block mb-0.5">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{stepName}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
