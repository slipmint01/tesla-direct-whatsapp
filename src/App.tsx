import {useEffect, useMemo, useState} from 'react';
import {ConciergeProcessSection} from './components/ConciergeProcessSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {InventorySection} from './components/InventorySection';
import {MobileStickyBar} from './components/MobileStickyBar';
import {ModelConfigurator} from './components/ModelConfigurator';
import {TopBar} from './components/TopBar';
import {buildWhatsAppOrderUrl, generateOrderRef, TESLA_MODELS} from './data/teslaModels';
import {AdminPage} from './pages/AdminPage';
import {
  DEFAULT_WHATSAPP_SETTINGS,
  ModelGuideKey,
  subscribeToWhatsAppSettings,
  WhatsAppSettings,
} from './services/whatsappSettings';

function isAdminPath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '');
  return normalized === '/admin';
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [selectedModelId, setSelectedModelId] = useState<ModelGuideKey>(TESLA_MODELS[1].id);
  const [settings, setSettings] = useState<WhatsAppSettings>(DEFAULT_WHATSAPP_SETTINGS);

  useEffect(() => {
    function handlePopState() {
      setPathname(window.location.pathname);
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToWhatsAppSettings((nextSettings) => {
      setSettings(nextSettings);
    });
    return unsubscribe;
  }, []);

  function navigateTo(nextPath: '/' | '/admin') {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }

  const activeModel =
    TESLA_MODELS.find((m) => m.id === selectedModelId) ?? TESLA_MODELS[0];

  const quickOrderUrl = useMemo(() => {
    const defaultTrim = activeModel.trims[0];
    const defaultPaint = activeModel.paints[0];
    const defaultInterior = activeModel.interiors[0];

    return buildWhatsAppOrderUrl(
      {
        referenceId: generateOrderRef(),
        source: 'configurator',
        modelId: activeModel.id,
        modelName: activeModel.name,
        trimName: defaultTrim.name,
        paintName: defaultPaint.name,
        interiorName: defaultInterior.name,
        paymentMode: 'Finance (72 mo)',
        totalPrice: defaultTrim.cashPrice + defaultPaint.priceDelta + defaultInterior.priceDelta,
        monthlyEst: defaultTrim.monthlyEst,
        buyerName: 'Direct Showroom Buyer',
        deliveryCity: 'Flexible / Hub Pickup',
      },
      settings
    );
  }, [activeModel, settings]);

  function scrollToConfigurator() {
    const el = document.getElementById('models');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  }

  if (isAdminPath(pathname)) {
    return (
      <AdminPage
        settings={settings}
        onNavigateHome={() => navigateTo('/')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F8] text-[#111318]">
      <TopBar quickOrderUrl={quickOrderUrl} />

      <main className="flex-1">
        <HeroSection onConfigureClick={scrollToConfigurator} />

        <ModelConfigurator
          selectedModelId={selectedModelId}
          onSelectModelId={(id) => setSelectedModelId(id as ModelGuideKey)}
          settings={settings}
        />

        <InventorySection settings={settings} />

        <ConciergeProcessSection settings={settings} />
      </main>

      <Footer
        settings={settings}
        onNavigateAdmin={() => navigateTo('/admin')}
      />

      <MobileStickyBar
        activeModel={activeModel}
        quickOrderUrl={quickOrderUrl}
      />
    </div>
  );
}
