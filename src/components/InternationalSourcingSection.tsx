import {FormEvent, useState} from 'react';
import {Check, ExternalLink, MessageCircle, Ship} from 'lucide-react';
import {
  CountryCode,
  CurrencyCode,
  formatConvertedPrice,
  getCountryByCode,
  getRegionLabel,
  LanguageCode,
  ORIGIN_MARKETS,
  SUPPORTED_COUNTRIES,
  SUPPORTED_LANGUAGES,
} from '../data/globalMarkets';
import {t} from '../data/translations';
import {
  buildSmartWhatsAppUrl,
  formatCurrency,
  generateOrderRef,
  TESLA_MODELS,
} from '../data/teslaModels';
import {
  createCustomerEnquiry,
  GlobalConfig,
  recordWhatsAppClick,
  RegionalDeskKey,
  resolveRegionalWhatsApp,
} from '../services/globalPlatformService';
import {ModelGuideKey, WhatsAppSettings} from '../services/whatsappSettings';

interface InternationalSourcingSectionProps {
  country: CountryCode;
  currency: CurrencyCode;
  language: LanguageCode;
  settings: WhatsAppSettings;
  globalConfig: GlobalConfig;
}

export function InternationalSourcingSection({
  country,
  currency,
  language,
  settings,
  globalConfig,
}: InternationalSourcingSectionProps) {
  const copy = t(language);
  const countryInfo = getCountryByCode(country);
  const languageObj = SUPPORTED_LANGUAGES.find((l) => l.code === language) ?? SUPPORTED_LANGUAGES[0];

  const [pathway, setPathway] = useState<'local' | 'international'>(
    countryInfo.isDirectMarket ? 'local' : 'international'
  );
  const [modelId, setModelId] = useState<ModelGuideKey>('model-y');
  const [modelYear, setModelYear] = useState<number>(2026);
  const [condition, setCondition] = useState<'New' | 'Certified' | 'Pre-Owned'>('New');
  const [mileageNote, setMileageNote] = useState('');
  const [originMarket, setOriginMarket] = useState<string>(
    globalConfig.sourcingConfig.defaultOriginMarket || ORIGIN_MARKETS[0]
  );
  const [destCountry, setDestCountry] = useState<CountryCode>(country);
  const [recipientOverride, setRecipientOverride] = useState<RegionalDeskKey | 'auto'>('auto');
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [enquiryTopics, setEnquiryTopics] = useState({
    shipping: true,
    importDocs: true,
    deliveryTimeline: true,
  });
  const [additionalNotes, setAdditionalNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdRecord, setCreatedRecord] = useState<{
    referenceId: string;
    verificationCode: string;
    whatsappUrl: string;
  } | null>(null);

  const selectedModel = TESLA_MODELS.find((m) => m.id === modelId) ?? TESLA_MODELS[0];
  const [trimIndex, setTrimIndex] = useState(0);
  const selectedTrim = selectedModel.trims[trimIndex] ?? selectedModel.trims[0];
  const destInfo = getCountryByCode(destCountry);

  const regionalDesk = resolveRegionalWhatsApp(
    destCountry,
    globalConfig,
    settings,
    recipientOverride === 'auto' ? undefined : recipientOverride
  );

  // Landed Cost Estimator calculation using admin-configured pricing + country defaults
  const modelPricing = globalConfig.marketPricing?.[modelId];
  const vehicleUsd = modelPricing?.baseUsdOverride || selectedTrim.cashPrice;
  const shippingUsd =
    pathway === 'local'
      ? Math.round((modelPricing?.shippingEstimateUsd || destInfo.defaultShippingUsd) * 0.5)
      : modelPricing?.shippingEstimateUsd || destInfo.defaultShippingUsd;
  const taxRate = modelPricing?.taxDutyPercent ?? destInfo.defaultTaxDutyPercent;
  const estimatedTaxUsd = Math.round(vehicleUsd * (taxRate / 100));
  const clearingUsd =
    pathway === 'local' ? 0 : modelPricing?.clearingFeeUsd ?? destInfo.defaultClearingUsd;
  const localDeliveryUsd = modelPricing?.localDeliveryUsd ?? destInfo.defaultLocalDeliveryUsd;
  const otherFeesUsd = modelPricing?.otherFeesUsd ?? 250;
  const indicativeLandedUsd =
    vehicleUsd + shippingUsd + estimatedTaxUsd + clearingUsd + localDeliveryUsd + otherFeesUsd;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg(null);

    if (customerName.trim().length < 2 || customerContact.trim().length < 3) {
      setErrorMsg('Please enter your name and email or phone number so we can register your enquiry reference.');
      return;
    }

    const ref = generateOrderRef();
    const topicList = [
      enquiryTopics.shipping ? 'Shipping quote' : '',
      enquiryTopics.importDocs ? 'Import documentation' : '',
      enquiryTopics.deliveryTimeline ? 'Delivery estimate' : '',
    ]
      .filter(Boolean)
      .join(', ');

    const combinedNotes = [
      `Topics: ${topicList || 'General sourcing'}`,
      condition === 'Pre-Owned' && mileageNote.trim() ? `Max Mileage: ${mileageNote.trim()}` : '',
      additionalNotes.trim(),
    ]
      .filter(Boolean)
      .join(' | ');

    setSubmitting(true);
    try {
      const saved = await createCustomerEnquiry({
        referenceId: ref,
        pathway,
        modelId: selectedModel.id,
        modelName: selectedModel.name,
        modelYear,
        trimName: selectedTrim.name,
        paintName: selectedModel.paints[0].name,
        interiorName: selectedModel.interiors[0].name,
        condition,
        originMarket: pathway === 'local' ? `${destInfo.name} Local Stock` : originMarket,
        destinationCountry: destInfo.name,
        region: destInfo.region,
        currency,
        language,
        customerName: customerName.trim(),
        customerContact: customerContact.trim(),
        deliveryCity: deliveryCity.trim() || destInfo.name,
        notes: combinedNotes,
      });

      const waUrl = buildSmartWhatsAppUrl(
        {
          referenceId: saved.referenceId,
          source: 'configurator',
          modelId: selectedModel.id,
          modelName: selectedModel.name,
          trimName: selectedTrim.name,
          paintName: selectedModel.paints[0].name,
          interiorName: selectedModel.interiors[0].name,
          paymentMode: 'Cash',
          totalPrice: vehicleUsd,
          monthlyEst: selectedTrim.monthlyEst,
          buyerName: customerName.trim(),
          deliveryCity: deliveryCity.trim() || destInfo.name,
        },
        settings,
        {
          destinationCountryName: destInfo.name,
          languageLabel: languageObj.label,
          currencyCode: currency,
          convertedPriceLabel: formatConvertedPrice(
            indicativeLandedUsd,
            currency,
            globalConfig.exchangeRates
          ),
          modelYear,
          vehicleCondition:
            condition === 'Pre-Owned' && mileageNote
              ? `${condition} (${mileageNote})`
              : condition,
          purchasePreference:
            pathway === 'local' ? 'Local Market Purchase' : 'International Sourcing',
          originPreference:
            pathway === 'local' ? `${destInfo.name} Local Inventory` : originMarket,
          additionalInstructions: `${combinedNotes} | Tracking PIN: ${saved.verificationCode}`,
          recipientDigits: regionalDesk.digits,
          recipientDeskName: regionalDesk.deskName,
          regionalGuideNote: regionalDesk.guideNote,
        }
      );

      void recordWhatsAppClick(selectedModel.id, destCountry, pathway);
      setCreatedRecord({
        referenceId: saved.referenceId,
        verificationCode: saved.verificationCode,
        whatsappUrl: waUrl,
      });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not save enquiry. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="sourcing" className="py-12 sm:py-16 lg:py-20 bg-[#F7F7F8] border-t border-black/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-[#5A606D] mb-2">
              {copy.sourcing.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] headline-balance">
              {copy.sourcing.title}
            </h2>
            <p className="text-sm text-[#525866] mt-2">{copy.sourcing.subtitle}</p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap p-1 bg-[#EAEAED] rounded-xl self-start lg:self-auto max-w-full">
            <button
              type="button"
              onClick={() => setPathway('local')}
              className={`min-h-[44px] sm:min-h-[42px] px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                pathway === 'local'
                  ? 'bg-white text-[#111318] shadow-sm'
                  : 'text-[#525866] hover:text-[#111318]'
              }`}
            >
              {copy.sourcing.tabLocal}
            </button>
            <button
              type="button"
              onClick={() => setPathway('international')}
              className={`min-h-[44px] sm:min-h-[42px] px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                pathway === 'international'
                  ? 'bg-white text-[#111318] shadow-sm'
                  : 'text-[#525866] hover:text-[#111318]'
              }`}
            >
              {copy.sourcing.tabInternational}
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Sourcing & Purchase Request Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="min-w-0 lg:col-span-7 bg-white rounded-2xl border border-black/8 p-4 sm:p-7 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="src-model" className="block text-xs font-medium text-[#373B45] mb-1">
                  Tesla Model
                </label>
                <select
                  id="src-model"
                  value={modelId}
                  onChange={(e) => {
                    setModelId(e.target.value as ModelGuideKey);
                    setTrimIndex(0);
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                >
                  {TESLA_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      Tesla {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="src-trim" className="block text-xs font-medium text-[#373B45] mb-1">
                  Trim
                </label>
                <select
                  id="src-trim"
                  value={trimIndex}
                  onChange={(e) => setTrimIndex(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                >
                  {selectedModel.trims.map((tr, idx) => (
                    <option key={tr.id} value={idx}>
                      {tr.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="src-year" className="block text-xs font-medium text-[#373B45] mb-1">
                  Model Year
                </label>
                <select
                  id="src-year"
                  value={modelYear}
                  onChange={(e) => setModelYear(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm font-mono text-[#111318]"
                >
                  <option value={2026}>2026</option>
                  <option value={2025}>2025</option>
                  <option value={2024}>2024</option>
                  <option value={2023}>2023</option>
                </select>
              </div>

              <div>
                <label htmlFor="src-cond" className="block text-xs font-medium text-[#373B45] mb-1">
                  Condition
                </label>
                <select
                  id="src-cond"
                  value={condition}
                  onChange={(e) =>
                    setCondition(e.target.value as 'New' | 'Certified' | 'Pre-Owned')
                  }
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                >
                  <option value="New">New</option>
                  <option value="Certified">Certified Pre-Owned</option>
                  <option value="Pre-Owned">Pre-Owned</option>
                </select>
              </div>

              <div>
                <label htmlFor="src-dest" className="block text-xs font-medium text-[#373B45] mb-1">
                  Destination Country
                </label>
                <select
                  id="src-dest"
                  value={destCountry}
                  onChange={(e) => setDestCountry(e.target.value as CountryCode)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                >
                  {SUPPORTED_COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {pathway === 'international' && (
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="src-origin"
                    className="block text-xs font-medium text-[#373B45] mb-1"
                  >
                    Preferred Origin Market
                  </label>
                  <select
                    id="src-origin"
                    value={originMarket}
                    onChange={(e) => setOriginMarket(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                  >
                    {ORIGIN_MARKETS.map((market) => (
                      <option key={market} value={market}>
                        {market}
                      </option>
                    ))}
                  </select>
                </div>

                {condition !== 'New' && (
                  <div>
                    <label
                      htmlFor="src-mileage"
                      className="block text-xs font-medium text-[#373B45] mb-1"
                    >
                      Preferred Mileage Cap
                    </label>
                    <input
                      id="src-mileage"
                      type="text"
                      value={mileageNote}
                      onChange={(e) => setMileageNote(e.target.value)}
                      placeholder="e.g. Under 25,000 mi / 40,000 km"
                      className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                    />
                  </div>
                )}
              </div>
            )}

            <div className="grid sm:grid-cols-3 gap-2 sm:gap-3">
              <label className="min-h-[44px] flex items-center gap-2.5 text-xs text-[#373B45] cursor-pointer">
                <input
                  type="checkbox"
                  checked={enquiryTopics.shipping}
                  onChange={(e) =>
                    setEnquiryTopics((prev) => ({...prev, shipping: e.target.checked}))
                  }
                  className="w-4 h-4 rounded border-black/25 shrink-0"
                />
                <span>Shipping Quote</span>
              </label>
              <label className="min-h-[44px] flex items-center gap-2.5 text-xs text-[#373B45] cursor-pointer">
                <input
                  type="checkbox"
                  checked={enquiryTopics.importDocs}
                  onChange={(e) =>
                    setEnquiryTopics((prev) => ({...prev, importDocs: e.target.checked}))
                  }
                  className="w-4 h-4 rounded border-black/25 shrink-0"
                />
                <span>Import Documentation</span>
              </label>
              <label className="min-h-[44px] flex items-center gap-2.5 text-xs text-[#373B45] cursor-pointer">
                <input
                  type="checkbox"
                  checked={enquiryTopics.deliveryTimeline}
                  onChange={(e) =>
                    setEnquiryTopics((prev) => ({...prev, deliveryTimeline: e.target.checked}))
                  }
                  className="w-4 h-4 rounded border-black/25 shrink-0"
                />
                <span>Delivery Estimate</span>
              </label>
            </div>

            <div className="grid sm:grid-cols-3 gap-3.5 pt-3 border-t border-black/8">
              <div>
                <label htmlFor="src-name" className="block text-xs font-medium text-[#373B45] mb-1">
                  Full Name
                </label>
                <input
                  id="src-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Claire Laurent"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                />
              </div>
              <div>
                <label
                  htmlFor="src-contact"
                  className="block text-xs font-medium text-[#373B45] mb-1"
                >
                  Email or WhatsApp Phone
                </label>
                <input
                  id="src-contact"
                  type="text"
                  value={customerContact}
                  onChange={(e) => setCustomerContact(e.target.value)}
                  placeholder="+33 6 12 34 56 78"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                />
              </div>
              <div>
                <label htmlFor="src-city" className="block text-xs font-medium text-[#373B45] mb-1">
                  Delivery City
                </label>
                <input
                  id="src-city"
                  type="text"
                  value={deliveryCity}
                  onChange={(e) => setDeliveryCity(e.target.value)}
                  placeholder="Paris / Rotterdam"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="src-recipient"
                  className="block text-xs font-medium text-[#373B45] mb-1"
                >
                  WhatsApp Sales Desk Recipient
                </label>
                <select
                  id="src-recipient"
                  value={recipientOverride}
                  onChange={(e) =>
                    setRecipientOverride(e.target.value as RegionalDeskKey | 'auto')
                  }
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                >
                  <option value="auto">
                    Auto ({getRegionLabel(destInfo.region)} — {regionalDesk.deskName})
                  </option>
                  <option value="global">Global Desk</option>
                  <option value="northAmerica">North America Desk</option>
                  <option value="europe">Europe &amp; UK Desk</option>
                  <option value="asiaPacific">Asia-Pacific Desk</option>
                  <option value="other">International Export Desk</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="src-notes"
                  className="block text-xs font-medium text-[#373B45] mb-1"
                >
                  Additional Instructions (Optional)
                </label>
                <input
                  id="src-notes"
                  type="text"
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="e.g. Need RHD / Winter wheels / CoC"
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                />
              </div>
            </div>

            <p className="text-xs text-[#646A78]">
              Availability, import eligibility, and binding delivery schedules require confirmation by
              our sales desk. Enquiries are logged as pending confirmation—never automatically marked
              as a confirmed purchase.
            </p>

            {errorMsg && (
              <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3">
                {errorMsg}
              </p>
            )}

            {createdRecord && (
              <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#166534]">
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Enquiry registered · Ref{' '}
                    <span className="font-mono">{createdRecord.referenceId}</span> · Tracking PIN{' '}
                    <span className="font-mono">{createdRecord.verificationCode}</span>
                  </span>
                </div>
                <p className="text-xs text-[#166534]">
                  Save your Reference &amp; PIN to check status anytime in Order Tracking below, and
                  tap below to send your brief directly to {regionalDesk.deskName} on WhatsApp.
                </p>
                <a
                  href={createdRecord.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open WhatsApp Chat ({regionalDesk.displayPhone})</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#111318] hover:bg-[#15803D] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Ship className="w-4 h-4" aria-hidden="true" />
              <span>{submitting ? 'Generating Enquiry Reference...' : copy.sourcing.submitEnquiry}</span>
            </button>
          </form>

          {/* Right: Destination Delivery Guide + Indicative Landed Cost Estimator */}
          <div className="min-w-0 lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-black/8 p-5 sm:p-6 space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5A606D]">
                  {copy.sourcing.estimatorTitle}
                </p>
                <h3 className="font-display text-lg font-bold text-[#111318] mt-1">
                  Tesla {selectedModel.name} → {destInfo.name}
                </h3>
              </div>

              <dl className="space-y-2.5 text-sm border-t border-black/6 pt-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Base Vehicle Price (USD)</dt>
                  <dd className="font-mono font-medium text-[#111318] tabular-nums">
                    {formatCurrency(vehicleUsd)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Shipping Estimate</dt>
                  <dd className="font-mono font-medium text-[#111318] tabular-nums">
                    {formatCurrency(shippingUsd)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Est. Taxes &amp; Duties ({taxRate}%)</dt>
                  <dd className="font-mono font-medium text-[#111318] tabular-nums">
                    {formatCurrency(estimatedTaxUsd)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Clearing &amp; Customs Handling</dt>
                  <dd className="font-mono font-medium text-[#111318] tabular-nums">
                    {formatCurrency(clearingUsd)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Local Delivery</dt>
                  <dd className="font-mono font-medium text-[#111318] tabular-nums">
                    {formatCurrency(localDeliveryUsd)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#525866]">Documentation &amp; Other</dt>
                  <dd className="font-mono font-medium text-[#111318] tabular-nums">
                    {formatCurrency(otherFeesUsd)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-3 border-t border-black/8 text-base">
                  <dt className="font-semibold text-[#111318]">Indicative Landed Total</dt>
                  <dd className="font-mono font-bold text-[#111318] tabular-nums text-right">
                    <span>{formatCurrency(indicativeLandedUsd)}</span>
                    {currency !== 'USD' && (
                      <span className="block text-xs font-normal text-[#525866]">
                        ≈{' '}
                        {formatConvertedPrice(
                          indicativeLandedUsd,
                          currency,
                          globalConfig.exchangeRates
                        )}{' '}
                        ({currency})
                      </span>
                    )}
                  </dd>
                </div>
              </dl>

              <p className="text-xs text-[#646A78] leading-relaxed pt-2 border-t border-black/6">
                {copy.sourcing.estimatorNote}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-black/8 p-5 sm:p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-[#111318]">
                {copy.sourcing.deliveryTitle} · {destInfo.name}
              </h3>

              <dl className="space-y-2.5 text-xs leading-relaxed">
                <div>
                  <dt className="font-semibold text-[#111318]">Estimated Shipping Duration</dt>
                  <dd className="text-[#525866]">{destInfo.shippingDuration}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#111318]">Import Duties &amp; Taxes</dt>
                  <dd className="text-[#525866]">{destInfo.importDutiesNote}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#111318]">Customs Documentation</dt>
                  <dd className="text-[#525866]">{destInfo.customsDocsNote}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#111318]">Local Registration &amp; Logistics</dt>
                  <dd className="text-[#525866]">
                    {destInfo.registrationNote} {destInfo.deliveryArrangement}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#111318]">Charging &amp; Connectivity</dt>
                  <dd className="text-[#525866]">
                    {destInfo.chargingStandard}. {destInfo.connectivityNote}.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#111318]">Warranty Coverage</dt>
                  <dd className="text-[#525866]">{destInfo.warrantyNote}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
