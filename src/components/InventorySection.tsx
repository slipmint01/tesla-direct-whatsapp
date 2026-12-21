import {useMemo, useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {
  CountryCode,
  CurrencyCode,
  formatConvertedPrice,
  getCountryByCode,
  LanguageCode,
  SUPPORTED_LANGUAGES,
} from '../data/globalMarkets';
import {
  buildSmartWhatsAppUrl,
  formatCurrency,
  generateOrderRef,
  InventoryUnit,
  READY_INVENTORY,
  VehicleCategory,
} from '../data/teslaModels';
import {
  AdminInventoryUnit,
  DEFAULT_GLOBAL_CONFIG,
  GlobalConfig,
  recordWhatsAppClick,
  resolveRegionalWhatsApp,
} from '../services/globalPlatformService';
import {WhatsAppSettings} from '../services/whatsappSettings';
import {ShowroomImage} from './ShowroomImage';

interface InventorySectionProps {
  settings: WhatsAppSettings;
  country?: CountryCode;
  currency?: CurrencyCode;
  language?: LanguageCode;
  globalConfig?: GlobalConfig;
  adminInventory?: AdminInventoryUnit[];
}

const FILTER_OPTIONS: ('All' | VehicleCategory)[] = ['All', 'Sedan', 'SUV', 'Truck'];

type MergedInventoryUnit = InventoryUnit & {
  originCountry?: string;
  condition?: string;
  marketCountry?: CountryCode;
};

export function InventorySection({
  settings,
  country = 'US',
  currency = 'USD',
  language = 'en',
  globalConfig = DEFAULT_GLOBAL_CONFIG,
  adminInventory = [],
}: InventorySectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<'All' | VehicleCategory>('All');
  const [marketScope, setMarketScope] = useState<'all' | 'local'>('all');

  const countryInfo = getCountryByCode(country);
  const languageInfo = SUPPORTED_LANGUAGES.find((l) => l.code === language) ?? SUPPORTED_LANGUAGES[0];
  const regionalDesk = resolveRegionalWhatsApp(country, globalConfig, settings);

  const mergedUnits = useMemo<MergedInventoryUnit[]>(() => {
    const adminMap = new Map<string, MergedInventoryUnit>();
    adminInventory.forEach((item) => {
      adminMap.set(item.stockCode.toUpperCase(), {
        ...item,
      });
    });

    const staticDefaults: MergedInventoryUnit[] = READY_INVENTORY.filter(
      (item) => !adminMap.has(item.stockCode.toUpperCase())
    ).map((item) => ({
      ...item,
      originCountry: 'United States',
      condition: item.odometerMiles <= 50 ? 'New' : 'Pre-Owned',
      marketCountry: 'US',
    }));

    return [...adminMap.values(), ...staticDefaults];
  }, [adminInventory]);

  const filteredUnits = mergedUnits.filter((unit) => {
    const matchesCategory = categoryFilter === 'All' || unit.category === categoryFilter;
    const matchesMarket =
      marketScope === 'all' || !unit.marketCountry || unit.marketCountry === country;
    return matchesCategory && matchesMarket;
  });

  function getUnitWhatsAppUrl(unit: MergedInventoryUnit): string {
    const convertedLabel =
      currency === 'USD'
        ? undefined
        : formatConvertedPrice(unit.price, currency, globalConfig.exchangeRates);

    return buildSmartWhatsAppUrl(
      {
        referenceId: generateOrderRef(),
        source: 'inventory',
        modelId: unit.modelId,
        modelName: unit.modelName,
        trimName: unit.trimName,
        paintName: unit.paintName,
        interiorName: unit.interiorName,
        paymentMode: 'Finance (72 mo)',
        totalPrice: unit.price,
        monthlyEst: unit.monthlyEst,
        buyerName: 'Direct Showroom Buyer',
        deliveryCity: `${unit.location.replace(' Hub', '')} -> ${countryInfo.name}`,
        stockCode: unit.stockCode,
      },
      settings,
      {
        destinationCountryName: countryInfo.name,
        languageLabel: languageInfo.nativeName,
        currencyCode: currency,
        convertedPriceLabel: convertedLabel,
        modelYear: unit.year,
        vehicleCondition: unit.condition || (unit.odometerMiles <= 50 ? 'New' : 'Pre-Owned'),
        purchasePreference:
          unit.marketCountry === country ? 'Local Market Inventory' : 'Cross-Border / Sourcing Unit',
        originPreference: unit.originCountry || unit.location,
        recipientDigits: regionalDesk.digits,
        recipientDeskName: regionalDesk.deskName,
        regionalGuideNote: regionalDesk.guideNote,
      }
    );
  }

  return (
    <section id="inventory" className="py-12 sm:py-16 lg:py-20 bg-white border-t border-black/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#5A606D] mb-2">
              02. Immediate Delivery Inventory
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] headline-balance">
              Pre-inspected units ready for 48–72 hour dispatch
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
            <div className="flex items-center gap-1 p-1 bg-[#F1F2F4] rounded-xl max-w-full overflow-x-auto no-scrollbar">
              <button
                type="button"
                onClick={() => setMarketScope('all')}
                className={`min-h-[44px] sm:min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  marketScope === 'all' ? 'bg-white text-[#111318] shadow-sm' : 'text-[#525866]'
                }`}
              >
                Global Stock
              </button>
              <button
                type="button"
                onClick={() => setMarketScope('local')}
                className={`min-h-[44px] sm:min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  marketScope === 'local' ? 'bg-white text-[#111318] shadow-sm' : 'text-[#525866]'
                }`}
              >
                {countryInfo.name} Only
              </button>
            </div>

            <div
              role="group"
              aria-label="Filter inventory by body style"
              className="flex items-center gap-1 p-1 bg-[#F1F2F4] rounded-xl self-start sm:self-auto max-w-full overflow-x-auto no-scrollbar"
            >
              {FILTER_OPTIONS.map((option) => {
                const active = categoryFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setCategoryFilter(option)}
                    className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#111318] shadow-sm'
                        : 'text-[#525866] hover:text-[#111318]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filteredUnits.length === 0 ? (
          <div className="bg-[#FAFAFB] rounded-2xl border border-black/8 p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-[#111318]">
              No stocked units listed specifically inside {countryInfo.name} right now.
            </p>
            <p className="text-xs text-[#525866]">
              Switch to Global Stock above or request a cross-border unit in International Sourcing below.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUnits.map((unit) => {
              const converted =
                currency === 'USD'
                  ? null
                  : formatConvertedPrice(unit.price, currency, globalConfig.exchangeRates);

              return (
                <article
                  key={unit.id}
                  className="group min-w-0 bg-[#FAFAFB] rounded-2xl border border-black/8 overflow-hidden flex flex-col justify-between transition-transform duration-200 sm:hover:-translate-y-0.5"
                >
                  <div>
                    <div className="aspect-[4/3] w-full bg-[#161920] overflow-hidden">
                      <ShowroomImage
                        src={unit.image}
                        alt={`${unit.year} Tesla ${unit.modelName} ${unit.trimName} in ${unit.paintName}`}
                        fallbackTitle={`Tesla ${unit.modelName}`}
                        aspectWidth={800}
                        aspectHeight={600}
                        className="w-full h-full object-cover transition-transform duration-300 sm:group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#646A78] mb-1.5">
                        <span className="font-mono">{unit.stockCode}</span>
                        <span>{unit.availability}</span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#111318]">
                        {unit.year} Tesla {unit.modelName}
                      </h3>
                      <p className="text-sm font-medium text-[#373B45] mt-0.5">{unit.trimName}</p>

                      <p className="text-xs text-[#5A606D] mt-2">
                        {unit.paintName} · {unit.interiorName} · {unit.odometerMiles.toLocaleString()} mi
                      </p>
                      <p className="text-xs text-[#5A606D] mt-1">
                        {unit.condition || 'New'} · Origin: {unit.originCountry || unit.location}
                      </p>

                      <dl className="grid grid-cols-3 gap-2 pt-4 mt-4 border-t border-black/6 text-xs">
                        <div>
                          <dt className="text-[#646A78]">Range</dt>
                          <dd className="font-mono font-semibold text-[#111318] tabular-nums mt-0.5">
                            {unit.rangeMiles} mi
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#646A78]">0–60 mph</dt>
                          <dd className="font-mono font-semibold text-[#111318] tabular-nums mt-0.5">
                            {unit.zeroToSixty}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#646A78]">Dispatch</dt>
                          <dd className="font-mono font-semibold text-[#111318] tabular-nums mt-0.5">
                            {unit.deliveryWindow}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-black/6 flex items-center justify-between gap-3 bg-white">
                    <div className="min-w-0">
                      <p className="font-mono text-base font-bold text-[#111318] tabular-nums">
                        {formatCurrency(unit.price)}
                      </p>
                      {converted ? (
                        <p className="text-xs text-[#15803D] font-mono tabular-nums truncate">
                          ≈ {converted} ind. · {unit.location}
                        </p>
                      ) : (
                        <p className="text-xs text-[#646A78] tabular-nums truncate">
                          {formatCurrency(unit.monthlyEst)}/mo · {unit.location}
                        </p>
                      )}
                    </div>

                    <a
                      href={getUnitWhatsAppUrl(unit)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => recordWhatsAppClick(unit.modelId, country, 'inventory')}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#111318] hover:bg-[#15803D] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111318]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Order</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
