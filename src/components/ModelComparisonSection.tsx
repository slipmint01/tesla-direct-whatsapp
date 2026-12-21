import {useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {
  CountryCode,
  CurrencyCode,
  formatConvertedPrice,
  getCountryByCode,
  LanguageCode,
  MODEL_COMPARISON_SPECS,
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
  GlobalConfig,
  recordWhatsAppClick,
  resolveRegionalWhatsApp,
} from '../services/globalPlatformService';
import {ModelGuideKey, WhatsAppSettings} from '../services/whatsappSettings';

interface ModelComparisonSectionProps {
  country: CountryCode;
  currency: CurrencyCode;
  language: LanguageCode;
  settings: WhatsAppSettings;
  globalConfig: GlobalConfig;
  onSelectModelForConfig: (modelId: ModelGuideKey) => void;
}

export function ModelComparisonSection({
  country,
  currency,
  language,
  settings,
  globalConfig,
  onSelectModelForConfig,
}: ModelComparisonSectionProps) {
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [visibleModelIds, setVisibleModelIds] = useState<ModelGuideKey[]>([
    'model-3',
    'model-y',
    'model-s',
    'model-x',
    'cybertruck',
  ]);

  const copy = t(language);
  const countryInfo = getCountryByCode(country);
  const languageObj = SUPPORTED_LANGUAGES.find((l) => l.code === language) ?? SUPPORTED_LANGUAGES[0];
  const regionalDesk = resolveRegionalWhatsApp(country, globalConfig, settings);

  function toggleModelVisibility(id: ModelGuideKey) {
    setVisibleModelIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev;
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  }

  const activeSpecs = MODEL_COMPARISON_SPECS.filter((s) =>
    visibleModelIds.includes(s.modelId)
  );

  return (
    <section id="compare" className="py-12 sm:py-16 lg:py-20 bg-white border-t border-black/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-[#5A606D] mb-2">
              {copy.comparison.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] headline-balance">
              {copy.comparison.title}
            </h2>
            <p className="text-sm text-[#525866] mt-2">{copy.comparison.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#F1F2F4] rounded-xl">
              {[2026, 2025, 2024].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer ${
                    selectedYear === yr
                      ? 'bg-white text-[#111318] shadow-sm'
                      : 'text-[#525866] hover:text-[#111318]'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Model Selection Toggle Strip */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {TESLA_MODELS.map((m) => {
            const active = visibleModelIds.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => toggleModelVisibility(m.id)}
                className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#111318] bg-[#111318] text-white'
                    : 'border-black/15 bg-white text-[#525866] hover:text-[#111318]'
                }`}
              >
                {m.name}
              </button>
            );
          })}
        </div>

        {/* Responsive Comparison Table */}
        <div className="overflow-x-auto overscroll-x-contain border border-black/8 rounded-2xl bg-[#FAFAFB]">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="border-b border-black/8 bg-white">
                <th className="p-4 text-xs font-semibold uppercase tracking-wider text-[#5A606D] w-48">
                  Specification
                </th>
                {activeSpecs.map((spec) => {
                  const modelObj = TESLA_MODELS.find((m) => m.id === spec.modelId)!;
                  const marketOverride = globalConfig.marketPricing?.[spec.modelId]?.baseUsdOverride;
                  const baseUsd = marketOverride || modelObj.trims[0].cashPrice;
                  const convertedLabel = formatConvertedPrice(
                    baseUsd,
                    currency,
                    globalConfig.exchangeRates
                  );

                  return (
                    <th key={spec.modelId} className="p-4 align-top">
                      <p className="font-display text-base font-bold text-[#111318]">
                        Tesla {spec.modelName}
                      </p>
                      <p className="font-mono text-sm font-semibold text-[#111318] tabular-nums mt-1">
                        {currency === 'USD' ? formatCurrency(baseUsd) : convertedLabel}
                      </p>
                      <p className="text-[11px] font-normal text-[#646A78] mt-0.5">
                        {currency === 'USD'
                          ? 'Base USD (confirmed)'
                          : `${formatCurrency(baseUsd)} USD · Indicative`}
                      </p>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/6 text-xs sm:text-sm">
              <tr>
                <td className="p-4 font-medium text-[#525866]">{copy.comparison.modelYear}</td>
                {activeSpecs.map((spec) => (
                  <td key={spec.modelId} className="p-4 font-mono tabular-nums text-[#111318]">
                    {spec.modelYears.includes(selectedYear)
                      ? selectedYear
                      : `${spec.modelYears[0]} (Latest)`}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#525866]">{copy.comparison.range}</td>
                {activeSpecs.map((spec) => {
                  const modelObj = TESLA_MODELS.find((m) => m.id === spec.modelId)!;
                  const maxRange = Math.max(...modelObj.trims.map((tr) => tr.rangeMiles));
                  return (
                    <td key={spec.modelId} className="p-4 font-mono tabular-nums text-[#111318]">
                      Up to {maxRange} mi
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#525866]">{copy.comparison.acceleration}</td>
                {activeSpecs.map((spec) => {
                  const modelObj = TESLA_MODELS.find((m) => m.id === spec.modelId)!;
                  const fastest = modelObj.trims[modelObj.trims.length - 1].zeroToSixty;
                  return (
                    <td key={spec.modelId} className="p-4 font-mono tabular-nums text-[#111318]">
                      {fastest}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#525866]">{copy.comparison.seating}</td>
                {activeSpecs.map((spec) => (
                  <td key={spec.modelId} className="p-4 text-[#111318]">
                    {spec.seating}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#525866]">{copy.comparison.cargo}</td>
                {activeSpecs.map((spec) => (
                  <td key={spec.modelId} className="p-4 font-mono tabular-nums text-[#111318]">
                    {spec.cargoCapacity}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#525866]">{copy.comparison.dimensions}</td>
                {activeSpecs.map((spec) => (
                  <td key={spec.modelId} className="p-4 font-mono text-xs tabular-nums text-[#111318]">
                    {spec.dimensionsMm}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#525866]">{copy.comparison.charging}</td>
                {activeSpecs.map((spec) => (
                  <td key={spec.modelId} className="p-4 text-xs text-[#111318] leading-relaxed">
                    <span className="font-mono font-semibold block">{spec.chargingPeakKw}</span>
                    <span className="text-[#646A78]">{spec.chargingNote}</span>
                    <span className="text-[#646A78] block mt-1">{spec.connectorNote}</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#525866]">Available Trims</td>
                {activeSpecs.map((spec) => {
                  const modelObj = TESLA_MODELS.find((m) => m.id === spec.modelId)!;
                  return (
                    <td key={spec.modelId} className="p-4 text-xs text-[#373B45] leading-relaxed">
                      {modelObj.trims.map((tr) => tr.name).join(' · ')}
                    </td>
                  );
                })}
              </tr>
              <tr className="bg-white">
                <td className="p-4 font-medium text-[#525866]">Actions</td>
                {activeSpecs.map((spec) => {
                  const modelObj = TESLA_MODELS.find((m) => m.id === spec.modelId)!;
                  const baseTrim = modelObj.trims[0];
                  const baseUsd =
                    globalConfig.marketPricing?.[spec.modelId]?.baseUsdOverride || baseTrim.cashPrice;
                  const waUrl = buildSmartWhatsAppUrl(
                    {
                      referenceId: generateOrderRef(),
                      source: 'configurator',
                      modelId: spec.modelId,
                      modelName: spec.modelName,
                      trimName: baseTrim.name,
                      paintName: modelObj.paints[0].name,
                      interiorName: modelObj.interiors[0].name,
                      paymentMode: 'Cash',
                      totalPrice: baseUsd,
                      monthlyEst: baseTrim.monthlyEst,
                      buyerName: 'Comparison Buyer',
                      deliveryCity: countryInfo.name,
                    },
                    settings,
                    {
                      destinationCountryName: countryInfo.name,
                      languageLabel: languageObj.label,
                      currencyCode: currency,
                      convertedPriceLabel: formatConvertedPrice(
                        baseUsd,
                        currency,
                        globalConfig.exchangeRates
                      ),
                      modelYear: selectedYear,
                      vehicleCondition: 'New',
                      purchasePreference: 'Direct Comparison Enquiry',
                      originPreference: countryInfo.isDirectMarket
                        ? 'Local Market Hub'
                        : globalConfig.sourcingConfig.defaultOriginMarket,
                      recipientDigits: regionalDesk.digits,
                      recipientDeskName: regionalDesk.deskName,
                      regionalGuideNote: regionalDesk.guideNote,
                    }
                  );

                  return (
                    <td key={spec.modelId} className="p-4">
                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectModelForConfig(spec.modelId);
                            document.getElementById('models')?.scrollIntoView({behavior: 'smooth'});
                          }}
                          className="min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-lg border border-black/15 hover:bg-black/5 text-xs font-semibold text-[#111318] transition-colors cursor-pointer"
                        >
                          {copy.comparison.configureAction}
                        </button>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            void recordWhatsAppClick(spec.modelId, country, 'comparison')
                          }
                          className="min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{copy.comparison.orderAction}</span>
                        </a>
                      </div>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
