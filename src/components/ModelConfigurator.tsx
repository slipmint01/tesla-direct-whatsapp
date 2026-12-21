import {useEffect, useMemo, useState} from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Expand,
  ExternalLink,
  Heart,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  CountryCode,
  CurrencyCode,
  formatConvertedPrice,
  getCountryByCode,
  LanguageCode,
  ORIGIN_MARKETS,
  SUPPORTED_LANGUAGES,
} from '../data/globalMarkets';
import {
  buildSmartWhatsAppMessage,
  buildSmartWhatsAppUrl,
  formatCurrency,
  generateOrderRef,
  OrderDraft,
  TESLA_MODELS,
  TeslaModel,
} from '../data/teslaModels';
import {
  createCustomerEnquiry,
  DEFAULT_GLOBAL_CONFIG,
  GlobalConfig,
  recordWhatsAppClick,
  RegionalDeskKey,
  resolveRegionalWhatsApp,
  SavedConfiguration,
} from '../services/globalPlatformService';
import {MODEL_ANGLE_GALLERIES} from '../data/showroomGallery';
import {useScrollLock} from '../hooks/useScrollLock';
import {ModelGuideKey, WhatsAppSettings} from '../services/whatsappSettings';
import {ShowroomImage} from './ShowroomImage';

interface ModelConfiguratorProps {
  selectedModelId: string;
  onSelectModelId: (modelId: string) => void;
  settings: WhatsAppSettings;
  country?: CountryCode;
  currency?: CurrencyCode;
  language?: LanguageCode;
  globalConfig?: GlobalConfig;
  isFavourite?: boolean;
  onToggleFavourite?: (modelId: ModelGuideKey) => void;
  onSaveConfiguration?: (config: SavedConfiguration) => void;
}

export function ModelConfigurator({
  selectedModelId,
  onSelectModelId,
  settings,
  country = 'US',
  currency = 'USD',
  language = 'en',
  globalConfig = DEFAULT_GLOBAL_CONFIG,
  isFavourite = false,
  onToggleFavourite,
  onSaveConfiguration,
}: ModelConfiguratorProps) {
  const activeModel: TeslaModel =
    TESLA_MODELS.find((m) => m.id === selectedModelId) ?? TESLA_MODELS[0];

  const [trimIndices, setTrimIndices] = useState<Record<string, number>>({
    'model-3': 1,
    'model-y': 1,
    'model-s': 0,
    'model-x': 0,
    cybertruck: 0,
  });
  const [paintIndices, setPaintIndices] = useState<Record<string, number>>({
    'model-3': 1,
    'model-y': 0,
    'model-s': 4,
    'model-x': 2,
    cybertruck: 0,
  });
  const [interiorIndices, setInteriorIndices] = useState<Record<string, number>>({
    'model-3': 0,
    'model-y': 0,
    'model-s': 0,
    'model-x': 0,
    cybertruck: 0,
  });

  const [modelYear, setModelYear] = useState<number>(2026);
  const [vehicleCondition, setVehicleCondition] = useState<'New' | 'Certified' | 'Pre-Owned'>('New');
  const [paymentMode, setPaymentMode] = useState<'Cash' | 'Finance (72 mo)'>('Finance (72 mo)');
  const [recipientOverride, setRecipientOverride] = useState<RegionalDeskKey | 'auto'>('auto');
  const [buyerName, setBuyerName] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [tradeInNote, setTradeInNote] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [loggedRef, setLoggedRef] = useState<{ref: string; pin: string} | null>(null);
  const [angleIndex, setAngleIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const modelAngles = MODEL_ANGLE_GALLERIES[activeModel.id as ModelGuideKey] ?? [
    {
      id: `${activeModel.id}-default`,
      label: 'Studio Exterior',
      imageUrl: activeModel.image,
      alt: `Tesla ${activeModel.name}`,
    },
  ];
  const currentAngle = modelAngles[angleIndex] ?? modelAngles[0];

  useScrollLock(isLightboxOpen);

  useEffect(() => {
    setAngleIndex(0);
  }, [activeModel.id]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  const trimIndex = trimIndices[activeModel.id] ?? 0;
  const paintIndex = paintIndices[activeModel.id] ?? 0;
  const interiorIndex = interiorIndices[activeModel.id] ?? 0;

  const activeTrim = activeModel.trims[trimIndex] ?? activeModel.trims[0];
  const activePaint = activeModel.paints[paintIndex] ?? activeModel.paints[0];
  const activeInterior = activeModel.interiors[interiorIndex] ?? activeModel.interiors[0];

  const baseModelOverride = globalConfig.marketPricing?.[activeModel.id as ModelGuideKey]?.baseUsdOverride;
  const trimOffset = activeTrim.cashPrice - activeModel.trims[0].cashPrice;
  const effectiveBaseCash =
    baseModelOverride && baseModelOverride > 0
      ? baseModelOverride + trimOffset
      : activeTrim.cashPrice;

  const conditionFactor =
    vehicleCondition === 'New' ? 1 : vehicleCondition === 'Certified' ? 0.88 : 0.78;
  const totalCashPrice = Math.round(
    (effectiveBaseCash + activePaint.priceDelta + activeInterior.priceDelta) * conditionFactor
  );
  const optionMonthlyDelta = Math.round(
    ((activePaint.priceDelta + activeInterior.priceDelta) / 72) * 1.12
  );
  const totalMonthlyEst = Math.round((activeTrim.monthlyEst + optionMonthlyDelta) * conditionFactor);

  const countryInfo = getCountryByCode(country);
  const languageInfo = SUPPORTED_LANGUAGES.find((l) => l.code === language) ?? SUPPORTED_LANGUAGES[0];
  const convertedCashPrice =
    currency === 'USD'
      ? undefined
      : formatConvertedPrice(totalCashPrice, currency, globalConfig.exchangeRates);

  const resolvedDesk = resolveRegionalWhatsApp(
    country,
    globalConfig,
    settings,
    recipientOverride === 'auto' ? undefined : recipientOverride
  );

  const stableRef = useMemo(
    () => generateOrderRef(),
    [activeModel.id, activeTrim.id, modelYear, vehicleCondition]
  );

  const orderDraft: OrderDraft = {
    referenceId: stableRef,
    source: 'configurator',
    modelId: activeModel.id,
    modelName: activeModel.name,
    trimName: activeTrim.name,
    paintName: activePaint.name,
    interiorName: activeInterior.name,
    paymentMode,
    totalPrice: totalCashPrice,
    monthlyEst: totalMonthlyEst,
    buyerName: buyerName.trim() || 'Direct Showroom Buyer',
    deliveryCity: deliveryCity.trim() || 'To Be Confirmed in Chat',
    tradeInNote: tradeInNote.trim() || undefined,
  };

  const smartContext = {
    destinationCountryName: countryInfo.name,
    languageLabel: languageInfo.nativeName,
    currencyCode: currency,
    convertedPriceLabel: convertedCashPrice,
    modelYear,
    vehicleCondition,
    purchasePreference: countryInfo.isDirectMarket
      ? `Local Market (${paymentMode})`
      : `International Export (${paymentMode})`,
    originPreference: countryInfo.isDirectMarket ? countryInfo.name : ORIGIN_MARKETS[0],
    recipientDigits: resolvedDesk.digits,
    recipientDeskName: resolvedDesk.deskName,
    regionalGuideNote: resolvedDesk.guideNote,
  };

  const whatsappUrl = buildSmartWhatsAppUrl(orderDraft, settings, smartContext);
  const modelAcquisitionGuide = settings.modelGuides[activeModel.id];

  function handleSaveConfig() {
    if (!onSaveConfiguration) return;
    onSaveConfiguration({
      id: `${activeModel.id}-${activeTrim.id}-${modelYear}-${Date.now()}`,
      modelId: activeModel.id as ModelGuideKey,
      modelName: activeModel.name,
      trimName: activeTrim.name,
      paintName: activePaint.name,
      interiorName: activeInterior.name,
      modelYear,
      condition: vehicleCondition,
      countryCode: country,
      currency,
      priceUsd: totalCashPrice,
      savedAt: new Date().toISOString(),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  }

  async function handleOrderClick() {
    recordWhatsAppClick(activeModel.id, country, 'configurator');
    try {
      const created = await createCustomerEnquiry({
        referenceId: stableRef,
        pathway: 'configurator',
        modelId: activeModel.id as ModelGuideKey,
        modelName: activeModel.name,
        modelYear,
        trimName: activeTrim.name,
        paintName: activePaint.name,
        interiorName: activeInterior.name,
        condition: vehicleCondition,
        originMarket: smartContext.originPreference,
        destinationCountry: countryInfo.name,
        region: countryInfo.region,
        currency,
        language,
        customerName: buyerName.trim() || 'Direct Showroom Buyer',
        customerContact: 'WhatsApp Initiated',
        deliveryCity: deliveryCity.trim() || countryInfo.name,
        notes: `${paymentMode}${tradeInNote.trim() ? ` · Trade-In: ${tradeInNote.trim()}` : ''}`,
      });
      setLoggedRef({ref: created.referenceId, pin: created.verificationCode});
    } catch {
      // Allow WhatsApp navigation even if offline
    }
  }

  return (
    <section id="models" className="py-12 sm:py-16 lg:py-20 bg-[#F7F7F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#5A606D] mb-2">
              01. Live Vehicle Configurator
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] headline-balance">
              Select your Tesla and order directly on WhatsApp
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Tesla Models"
            className="flex items-center gap-1.5 p-1 bg-[#EAEAED] rounded-xl overflow-x-auto no-scrollbar max-w-full"
          >
            {TESLA_MODELS.map((model) => {
              const isSelected = model.id === activeModel.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectModelId(model.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#E82127] ${
                    isSelected
                      ? 'bg-white text-[#111318] shadow-sm'
                      : 'text-[#525866] hover:text-[#111318]'
                  }`}
                >
                  {model.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Visual & Performance Spec Column */}
          <div className="min-w-0 lg:col-span-7 space-y-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-black/8 overflow-hidden">
              <div className="aspect-[4/3] w-full bg-[#161920] relative overflow-hidden group">
                <ShowroomImage
                  src={currentAngle.imageUrl}
                  alt={`${currentAngle.alt} — ${activePaint.name}`}
                  fallbackTitle={`Tesla ${activeModel.name}`}
                  aspectWidth={1200}
                  aspectHeight={900}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  aria-label={`Expand ${activeModel.name} ${currentAngle.label} photograph`}
                  className="absolute top-3 right-3 min-h-[44px] px-3 py-1.5 rounded-lg bg-black/60 hover:bg-black/85 backdrop-blur-sm border border-white/15 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-opacity cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Inspect</span>
                </button>
              </div>

              {modelAngles.length > 1 && (
                <div className="px-4 py-3 bg-[#FAFAFB] border-t border-black/6 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                  {modelAngles.map((shot, idx) => {
                    const activeShot = idx === angleIndex;
                    return (
                      <button
                        key={shot.id}
                        type="button"
                        onClick={() => setAngleIndex(idx)}
                        aria-pressed={activeShot}
                        className={`flex items-center gap-2.5 pr-3 p-1 rounded-xl border text-left transition-all shrink-0 cursor-pointer ${
                          activeShot
                            ? 'border-[#111318] bg-white shadow-xs'
                            : 'border-black/8 bg-white/70 hover:bg-white'
                        }`}
                      >
                        <div className="w-14 aspect-[4/3] rounded-lg overflow-hidden bg-[#161920] shrink-0">
                          <ShowroomImage
                            src={shot.imageUrl}
                            alt={shot.label}
                            fallbackTitle={activeModel.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="text-xs font-semibold text-[#111318] whitespace-nowrap">
                          {shot.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="p-5 sm:p-6 border-t border-black/6">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111318]">
                      {modelYear} Tesla {activeModel.name}
                    </h3>
                    <p className="text-sm text-[#525866] mt-1">{activeModel.tagline}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {onToggleFavourite && (
                      <button
                        type="button"
                        onClick={() => onToggleFavourite(activeModel.id as ModelGuideKey)}
                        aria-label={isFavourite ? 'Remove from favourites' : 'Save to favourites'}
                        className={`min-h-[44px] sm:min-h-[40px] px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                          isFavourite
                            ? 'border-[#E82127]/30 bg-[#FEF2F2] text-[#B91C1C]'
                            : 'border-black/12 text-[#373B45] hover:bg-black/5'
                        }`}
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${isFavourite ? 'fill-[#E82127] text-[#E82127]' : ''}`}
                          aria-hidden="true"
                        />
                        <span>{isFavourite ? 'Saved' : 'Favourite'}</span>
                      </button>
                    )}

                    {onSaveConfiguration && (
                      <button
                        type="button"
                        onClick={handleSaveConfig}
                        className="min-h-[44px] sm:min-h-[40px] px-3 py-1.5 rounded-lg border border-black/12 text-[#373B45] hover:bg-black/5 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{savedNotice ? 'Saved!' : 'Save Build'}</span>
                      </button>
                    )}
                  </div>
                </div>

                <dl className="grid grid-cols-3 gap-4 pt-4 border-t border-black/6">
                  <div>
                    <dt className="text-xs text-[#646A78]">Range (EPA)</dt>
                    <dd className="font-mono text-lg sm:text-xl font-semibold text-[#111318] tabular-nums mt-0.5">
                      {activeTrim.rangeMiles} mi
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#646A78]">0–60 mph</dt>
                    <dd className="font-mono text-lg sm:text-xl font-semibold text-[#111318] tabular-nums mt-0.5">
                      {activeTrim.zeroToSixty}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#646A78]">Top Speed</dt>
                    <dd className="font-mono text-lg sm:text-xl font-semibold text-[#111318] tabular-nums mt-0.5">
                      {activeTrim.topSpeedMph} mph
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 pt-4 border-t border-black/6 text-xs text-[#4A4F59] leading-relaxed space-y-1.5">
                  <p>
                    <span className="font-semibold text-[#111318]">
                      How to get this {activeModel.name}:
                    </span>{' '}
                    {modelAcquisitionGuide}
                  </p>
                  <p className="text-[#646A78]">
                    Destination: <span className="font-medium text-[#111318]">{countryInfo.name}</span> ·{' '}
                    Charging: {countryInfo.chargingStandard} · {countryInfo.connectivityNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contiguous Purchase & Direct WhatsApp Order Module */}
          <div className="min-w-0 lg:col-span-5 bg-white rounded-2xl border border-black/8 p-4 sm:p-6 space-y-6">
            {/* Payment & Multi-Currency Display */}
            <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-black/8">
              <div className="min-w-0">
                <p className="text-xs text-[#646A78]">
                  {paymentMode === 'Cash' ? 'Reference Cash Price (USD Base)' : 'Estimated 72-mo Finance'}
                </p>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#111318] tabular-nums mt-0.5">
                  {paymentMode === 'Cash'
                    ? formatCurrency(totalCashPrice)
                    : `${formatCurrency(totalMonthlyEst)}/mo`}
                </p>
                {convertedCashPrice && (
                  <p className="font-mono text-sm font-semibold text-[#15803D] tabular-nums mt-0.5">
                    ≈ {convertedCashPrice} ({currency} indicative)
                  </p>
                )}
                <p className="text-xs text-[#646A78] tabular-nums mt-0.5">
                  {paymentMode === 'Cash'
                    ? `Or ${formatCurrency(totalMonthlyEst)}/mo est. finance`
                    : `${formatCurrency(totalCashPrice)} USD base · Indicative until quoted`}
                </p>
              </div>

              <div className="flex p-1 bg-[#F1F2F4] rounded-lg shrink-0">
                {(['Finance (72 mo)', 'Cash'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPaymentMode(mode)}
                    className={`min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-md text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      paymentMode === mode
                        ? 'bg-white text-[#111318] shadow-sm'
                        : 'text-[#525866] hover:text-[#111318]'
                    }`}
                  >
                    {mode === 'Cash' ? 'Cash' : 'Finance'}
                  </button>
                ))}
              </div>
            </div>

            {/* Model Year & Vehicle Condition */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cfg-year" className="block text-xs font-semibold uppercase tracking-wider text-[#525866] mb-1.5">
                  Model Year
                </label>
                <select
                  id="cfg-year"
                  value={modelYear}
                  onChange={(e) => setModelYear(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm font-medium text-[#111318]"
                >
                  <option value={2026}>2026 Model</option>
                  <option value={2025}>2025 Model</option>
                  <option value={2024}>2024 Model</option>
                </select>
              </div>
              <div>
                <label htmlFor="cfg-condition" className="block text-xs font-semibold uppercase tracking-wider text-[#525866] mb-1.5">
                  Condition
                </label>
                <select
                  id="cfg-condition"
                  value={vehicleCondition}
                  onChange={(e) =>
                    setVehicleCondition(e.target.value as 'New' | 'Certified' | 'Pre-Owned')
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm font-medium text-[#111318]"
                >
                  <option value="New">New</option>
                  <option value="Certified">Certified Pre-Owned</option>
                  <option value="Pre-Owned">Pre-Owned</option>
                </select>
              </div>
            </div>

            {/* Trim Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#525866]">
                  Powertrain &amp; Trim
                </span>
                <span className="text-[#646A78]">{activeTrim.drivetrain}</span>
              </div>
              <div className="space-y-2">
                {activeModel.trims.map((trim, index) => {
                  const selected = index === trimIndex;
                  return (
                    <button
                      key={trim.id}
                      type="button"
                      onClick={() =>
                        setTrimIndices((prev) => ({...prev, [activeModel.id]: index}))
                      }
                      className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#111318] bg-[#111318]/[0.03]'
                          : 'border-black/10 hover:border-black/25 bg-white'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#111318]">{trim.name}</p>
                        <p className="text-xs text-[#646A78] tabular-nums">
                          {trim.rangeMiles} mi · {trim.zeroToSixty} 0–60 mph
                        </p>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#111318] tabular-nums shrink-0">
                        {formatCurrency(trim.cashPrice)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paint Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#525866]">
                  Exterior Finish
                </span>
                <span className="text-[#111318] font-medium">
                  {activePaint.name}{' '}
                  <span className="text-[#646A78] font-mono tabular-nums">
                    {activePaint.priceDelta === 0
                      ? 'Included'
                      : `+${formatCurrency(activePaint.priceDelta)}`}
                  </span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                {activeModel.paints.map((paint, index) => {
                  const selected = index === paintIndex;
                  return (
                    <button
                      key={paint.id}
                      type="button"
                      aria-label={`Select ${paint.name}`}
                      title={paint.name}
                      onClick={() =>
                        setPaintIndices((prev) => ({...prev, [activeModel.id]: index}))
                      }
                      className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                        selected
                          ? 'border-[#111318] ring-2 ring-[#111318] ring-offset-2'
                          : 'border-black/15 hover:scale-105'
                      }`}
                      style={{backgroundColor: paint.hex}}
                    >
                      {selected && (
                        <Check
                          className={`w-4 h-4 ${
                            paint.id === 'pearl-white' || paint.id === 'satin-white'
                              ? 'text-[#111318]'
                              : 'text-white'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interior Selector */}
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#525866]">
                Interior Cabin
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {activeModel.interiors.map((interior, index) => {
                  const selected = index === interiorIndex;
                  return (
                    <button
                      key={interior.id}
                      type="button"
                      onClick={() =>
                        setInteriorIndices((prev) => ({...prev, [activeModel.id]: index}))
                      }
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#111318] bg-[#111318]/[0.03]'
                          : 'border-black/10 hover:border-black/25'
                      }`}
                    >
                      <span className="block text-xs sm:text-sm font-semibold text-[#111318]">
                        {interior.name}
                      </span>
                      <span className="block text-xs text-[#646A78] font-mono tabular-nums">
                        {interior.priceDelta === 0
                          ? 'Included'
                          : `+${formatCurrency(interior.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Buyer Details & Regional Routing */}
            <div className="space-y-3 pt-4 border-t border-black/8">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="buyer-name"
                    className="block text-xs font-medium text-[#373B45] mb-1"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="buyer-name"
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318] placeholder:text-[#8B919E] focus:outline-none focus:border-[#111318] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="delivery-city"
                    className="block text-xs font-medium text-[#373B45] mb-1"
                  >
                    Delivery City ({countryInfo.name})
                  </label>
                  <input
                    id="delivery-city"
                    type="text"
                    value={deliveryCity}
                    onChange={(e) => setDeliveryCity(e.target.value)}
                    placeholder={countryInfo.name === 'United States' ? 'Austin, TX' : 'Destination City'}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318] placeholder:text-[#8B919E] focus:outline-none focus:border-[#111318] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="trade-in"
                    className="block text-xs font-medium text-[#373B45] mb-1"
                  >
                    Trade-In Vehicle (Optional)
                  </label>
                  <input
                    id="trade-in"
                    type="text"
                    value={tradeInNote}
                    onChange={(e) => setTradeInNote(e.target.value)}
                    placeholder="e.g. 2022 BMW 330i · 28k mi"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318] placeholder:text-[#8B919E] focus:outline-none focus:border-[#111318] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cfg-desk"
                    className="block text-xs font-medium text-[#373B45] mb-1"
                  >
                    WhatsApp Sales Desk
                  </label>
                  <select
                    id="cfg-desk"
                    value={recipientOverride}
                    onChange={(e) => setRecipientOverride(e.target.value as RegionalDeskKey | 'auto')}
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
                  >
                    <option value="auto">Auto ({countryInfo.region})</option>
                    <option value="global">Global Enquiries Desk</option>
                    <option value="northAmerica">North America Desk</option>
                    <option value="europe">Europe &amp; UK Desk</option>
                    <option value="asiaPacific">Asia-Pacific Desk</option>
                    <option value="other">Other International Desk</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Live WhatsApp Message Preview Toggle */}
            <div className="border border-black/8 rounded-xl bg-[#FAFAFB]">
              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                className="w-full min-h-[44px] px-3.5 py-2.5 flex items-center justify-between text-xs font-medium text-[#4A4F59] hover:text-[#111318] cursor-pointer"
              >
                <span>
                  Preview WhatsApp message ({resolvedDesk.deskName} · {resolvedDesk.displayPhone})
                </span>
                {showPreview ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              {showPreview && (
                <pre className="px-3.5 pb-3.5 text-xs font-mono text-[#373B45] whitespace-pre-wrap break-words leading-relaxed border-t border-black/6 pt-3">
                  {buildSmartWhatsAppMessage(orderDraft, settings, smartContext)}
                </pre>
              )}
            </div>

            {loggedRef && (
              <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] px-3.5 py-2.5 text-xs text-[#166534]">
                Enquiry Ref: <span className="font-mono font-bold">{loggedRef.ref}</span> · Tracking PIN:{' '}
                <span className="font-mono font-bold">{loggedRef.pin}</span> (save to track progress below)
              </div>
            )}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOrderClick}
              className="w-full min-h-[50px] px-5 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Order {activeModel.name} on WhatsApp</span>
              <ExternalLink className="w-4 h-4 opacity-80 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Tesla ${activeModel.name} — ${currentAngle.label}`}
          className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden overscroll-contain bg-[#050608]/95 backdrop-blur-md flex flex-col justify-between pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="flex items-center justify-between gap-4 text-white min-w-0 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-[#9CA3AF] truncate">
                {modelYear} Tesla {activeModel.name} · {activePaint.name}
              </p>
              <h3 className="font-display text-base sm:text-lg font-bold text-white truncate">
                {currentAngle.label}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close photograph viewer"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="flex-1 min-h-0 flex items-center justify-center my-3 sm:my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentAngle.imageUrl}
              alt={`${currentAngle.alt} — ${activePaint.name}`}
              referrerPolicy="no-referrer"
              decoding="async"
              className="max-h-[62dvh] sm:max-h-[72dvh] max-w-full w-auto h-auto object-contain rounded-xl shadow-2xl"
            />
          </div>

          {modelAngles.length > 1 && (
            <div
              className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 shrink-0 max-w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {modelAngles.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setAngleIndex(idx)}
                  aria-label={`View ${shot.label}`}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    idx === angleIndex
                      ? 'bg-white text-[#111318]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {shot.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
