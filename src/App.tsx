import {useEffect, useMemo, useState} from 'react';
import {ConciergeProcessSection} from './components/ConciergeProcessSection';
import {CustomerExperienceSection} from './components/CustomerExperienceSection';
import {Footer} from './components/Footer';
import {GlobalContextBar} from './components/GlobalContextBar';
import {HeroSection} from './components/HeroSection';
import {InternationalSourcingSection} from './components/InternationalSourcingSection';
import {InventorySection} from './components/InventorySection';
import {MobileStickyBar} from './components/MobileStickyBar';
import {ModelComparisonSection} from './components/ModelComparisonSection';
import {ModelConfigurator} from './components/ModelConfigurator';
import {OrderTrackingSection} from './components/OrderTrackingSection';
import {TopBar} from './components/TopBar';
import {
  CountryCode,
  CurrencyCode,
  formatConvertedPrice,
  getCountryByCode,
  LanguageCode,
  SUPPORTED_LANGUAGES,
} from './data/globalMarkets';
import {
  buildSmartWhatsAppUrl,
  generateOrderRef,
  TESLA_MODELS,
} from './data/teslaModels';
import {AdminPage} from './pages/AdminPage';
import {
  AdminInventoryUnit,
  ContentFaq,
  CustomerTestimonial,
  DEFAULT_FAQS,
  DEFAULT_GALLERY,
  DEFAULT_GLOBAL_CONFIG,
  DeliveryGalleryItem,
  GlobalConfig,
  loadCustomerPreferences,
  loadFavouriteModels,
  loadSavedConfigs,
  removeCustomerConfig,
  resolveRegionalWhatsApp,
  saveCustomerConfig,
  saveCustomerPreferences,
  SavedConfiguration,
  subscribeToAdminInventory,
  subscribeToDeliveryGallery,
  subscribeToFaqs,
  subscribeToGlobalConfig,
  subscribeToTestimonials,
  toggleFavouriteModel,
} from './services/globalPlatformService';
import {
  DEFAULT_WHATSAPP_SETTINGS,
  ModelGuideKey,
  subscribeToWhatsAppSettings,
  WhatsAppSettings,
} from './services/whatsappSettings';

function isAdminPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  return normalized === '/admin';
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [selectedModelId, setSelectedModelId] = useState<ModelGuideKey>(TESLA_MODELS[1].id);
  const [settings, setSettings] = useState<WhatsAppSettings>(DEFAULT_WHATSAPP_SETTINGS);
  const [globalConfig, setGlobalConfig] = useState<GlobalConfig>(DEFAULT_GLOBAL_CONFIG);

  const [prefs, setPrefs] = useState(() =>
    loadCustomerPreferences({
      country: DEFAULT_GLOBAL_CONFIG.defaultCountry,
      currency: DEFAULT_GLOBAL_CONFIG.defaultCurrency,
      language: DEFAULT_GLOBAL_CONFIG.defaultLanguage,
    })
  );

  const [adminInventory, setAdminInventory] = useState<AdminInventoryUnit[]>([]);
  const [faqs, setFaqs] = useState<ContentFaq[]>(DEFAULT_FAQS);
  const [testimonials, setTestimonials] = useState<CustomerTestimonial[]>([]);
  const [gallery, setGallery] = useState<DeliveryGalleryItem[]>(DEFAULT_GALLERY);
  const [savedConfigs, setSavedConfigs] = useState<SavedConfiguration[]>(() => loadSavedConfigs());
  const [favourites, setFavourites] = useState<ModelGuideKey[]>(() => loadFavouriteModels());

  useEffect(() => {
    function handlePopState() {
      setPathname(window.location.pathname);
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const unsubWhatsApp = subscribeToWhatsAppSettings((nextSettings) => {
      setSettings(nextSettings);
    });
    const unsubGlobal = subscribeToGlobalConfig((nextConfig) => {
      setGlobalConfig(nextConfig);
    });
    const unsubInventory = subscribeToAdminInventory((items) => {
      setAdminInventory(items);
    });
    const unsubFaqs = subscribeToFaqs((items) => {
      setFaqs(items.length > 0 ? items : DEFAULT_FAQS);
    });
    const unsubTestimonials = subscribeToTestimonials(false, (items) => {
      setTestimonials(items);
    });
    const unsubGallery = subscribeToDeliveryGallery(false, (items) => {
      setGallery(items.length > 0 ? items : DEFAULT_GALLERY);
    });

    return () => {
      unsubWhatsApp();
      unsubGlobal();
      unsubInventory();
      unsubFaqs();
      unsubTestimonials();
      unsubGallery();
    };
  }, []);

  function updatePreferences(next: Partial<typeof prefs>) {
    setPrefs((prev) => {
      const merged = {...prev, ...next};
      saveCustomerPreferences(merged);
      return merged;
    });
  }

  function handleChangeCountry(code: CountryCode) {
    const countryObj = getCountryByCode(code);
    const nextCurrency = globalConfig.supportedCurrencies.includes(countryObj.defaultCurrency)
      ? countryObj.defaultCurrency
      : prefs.currency;
    updatePreferences({country: code, currency: nextCurrency});
  }

  function handleChangeCurrency(code: CurrencyCode) {
    updatePreferences({currency: code});
  }

  function handleChangeLanguage(code: LanguageCode) {
    updatePreferences({language: code});
  }

  function navigateTo(nextPath: '/' | '/admin') {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }

  const activeModel =
    TESLA_MODELS.find((m) => m.id === selectedModelId) ?? TESLA_MODELS[0];
  const countryInfo = getCountryByCode(prefs.country);
  const languageInfo =
    SUPPORTED_LANGUAGES.find((l) => l.code === prefs.language) ?? SUPPORTED_LANGUAGES[0];
  const regionalDesk = resolveRegionalWhatsApp(prefs.country, globalConfig, settings);

  const quickOrderUrl = useMemo(() => {
    const defaultTrim = activeModel.trims[0];
    const defaultPaint = activeModel.paints[0];
    const defaultInterior = activeModel.interiors[0];
    const cashPrice =
      defaultTrim.cashPrice + defaultPaint.priceDelta + defaultInterior.priceDelta;
    const convertedLabel =
      prefs.currency === 'USD'
        ? undefined
        : formatConvertedPrice(cashPrice, prefs.currency, globalConfig.exchangeRates);

    return buildSmartWhatsAppUrl(
      {
        referenceId: generateOrderRef(),
        source: 'configurator',
        modelId: activeModel.id,
        modelName: activeModel.name,
        trimName: defaultTrim.name,
        paintName: defaultPaint.name,
        interiorName: defaultInterior.name,
        paymentMode: 'Finance (72 mo)',
        totalPrice: cashPrice,
        monthlyEst: defaultTrim.monthlyEst,
        buyerName: 'Direct Showroom Buyer',
        deliveryCity: `Flexible / ${countryInfo.name}`,
      },
      settings,
      {
        destinationCountryName: countryInfo.name,
        languageLabel: languageInfo.nativeName,
        currencyCode: prefs.currency,
        convertedPriceLabel: convertedLabel,
        modelYear: 2026,
        vehicleCondition: 'New',
        purchasePreference: countryInfo.isDirectMarket
          ? 'Local Market Purchase'
          : 'International Sourcing',
        originPreference: countryInfo.isDirectMarket ? countryInfo.name : 'United States (NACS)',
        recipientDigits: regionalDesk.digits,
        recipientDeskName: regionalDesk.deskName,
        regionalGuideNote: regionalDesk.guideNote,
      }
    );
  }, [
    activeModel,
    countryInfo,
    globalConfig.exchangeRates,
    languageInfo,
    prefs.currency,
    regionalDesk,
    settings,
  ]);

  function scrollToConfigurator(modelId?: ModelGuideKey) {
    if (modelId) {
      setSelectedModelId(modelId);
    }
    const el = document.getElementById('models');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  }

  function handleSaveConfig(config: SavedConfiguration) {
    setSavedConfigs(saveCustomerConfig(config));
  }

  function handleRemoveSavedConfig(id: string) {
    setSavedConfigs(removeCustomerConfig(id));
  }

  function handleToggleFavourite(modelId: ModelGuideKey) {
    setFavourites(toggleFavouriteModel(modelId));
  }

  if (isAdminPath(pathname)) {
    return (
      <AdminPage
        settings={settings}
        globalConfig={globalConfig}
        adminInventory={adminInventory}
        faqs={faqs}
        gallery={gallery}
        onNavigateHome={() => navigateTo('/')}
      />
    );
  }

  return (
    <div className="min-h-dvh flex flex-col bg-[#F7F7F8] text-[#111318] overflow-x-clip">
      <TopBar quickOrderUrl={quickOrderUrl} language={prefs.language} />

      <main className="flex-1 min-w-0">
        <GlobalContextBar
          country={prefs.country}
          currency={prefs.currency}
          language={prefs.language}
          globalConfig={globalConfig}
          savedCount={savedConfigs.length}
          favouritesCount={favourites.length}
          onChangeCountry={handleChangeCountry}
          onChangeCurrency={handleChangeCurrency}
          onChangeLanguage={handleChangeLanguage}
        />

        <HeroSection
          onConfigureClick={() => scrollToConfigurator()}
          language={prefs.language}
        />

        <ModelConfigurator
          selectedModelId={selectedModelId}
          onSelectModelId={(id) => setSelectedModelId(id as ModelGuideKey)}
          settings={settings}
          country={prefs.country}
          currency={prefs.currency}
          language={prefs.language}
          globalConfig={globalConfig}
          isFavourite={favourites.includes(selectedModelId)}
          onToggleFavourite={handleToggleFavourite}
          onSaveConfiguration={handleSaveConfig}
        />

        <ModelComparisonSection
          country={prefs.country}
          currency={prefs.currency}
          language={prefs.language}
          settings={settings}
          globalConfig={globalConfig}
          onSelectModelForConfig={(id) => scrollToConfigurator(id)}
        />

        <InventorySection
          settings={settings}
          country={prefs.country}
          currency={prefs.currency}
          language={prefs.language}
          globalConfig={globalConfig}
          adminInventory={adminInventory}
        />

        <InternationalSourcingSection
          country={prefs.country}
          currency={prefs.currency}
          language={prefs.language}
          settings={settings}
          globalConfig={globalConfig}
        />

        <OrderTrackingSection
          country={prefs.country}
          language={prefs.language}
          settings={settings}
          globalConfig={globalConfig}
        />

        <ConciergeProcessSection
          settings={settings}
          country={prefs.country}
          currency={prefs.currency}
          language={prefs.language}
          globalConfig={globalConfig}
        />

        <CustomerExperienceSection
          country={prefs.country}
          currency={prefs.currency}
          language={prefs.language}
          settings={settings}
          globalConfig={globalConfig}
          savedConfigs={savedConfigs}
          favourites={favourites}
          faqs={faqs}
          testimonials={testimonials}
          gallery={gallery}
          onLoadSavedConfig={(id) => scrollToConfigurator(id)}
          onRemoveSavedConfig={handleRemoveSavedConfig}
          onToggleFavourite={handleToggleFavourite}
        />
      </main>

      <Footer
        settings={settings}
        onNavigateAdmin={() => navigateTo('/admin')}
      />

      <MobileStickyBar
        activeModel={activeModel}
        quickOrderUrl={quickOrderUrl}
        currency={prefs.currency}
        exchangeRates={globalConfig.exchangeRates}
        language={prefs.language}
      />
    </div>
  );
}
