import {useState} from 'react';
import {ConciergeProcessSection} from './components/ConciergeProcessSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {InventorySection} from './components/InventorySection';
import {MobileStickyBar} from './components/MobileStickyBar';
import {ModelConfigurator} from './components/ModelConfigurator';
import {TopBar} from './components/TopBar';
import {WhatsAppOrderSheet} from './components/WhatsAppOrderSheet';
import {generateOrderRef, OrderDraft, TESLA_MODELS} from './data/teslaModels';

export default function App() {
  const [selectedModelId, setSelectedModelId] = useState<string>(TESLA_MODELS[1].id);
  const [activeOrder, setActiveOrder] = useState<OrderDraft | null>(null);

  const activeModel =
    TESLA_MODELS.find((m) => m.id === selectedModelId) ?? TESLA_MODELS[0];

  function scrollToConfigurator() {
    const el = document.getElementById('models');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  }

  function handleQuickWhatsAppOrder() {
    const defaultTrim = activeModel.trims[0];
    const defaultPaint = activeModel.paints[0];
    const defaultInterior = activeModel.interiors[0];

    setActiveOrder({
      referenceId: generateOrderRef(),
      source: 'configurator',
      modelName: activeModel.name,
      trimName: defaultTrim.name,
      paintName: defaultPaint.name,
      interiorName: defaultInterior.name,
      paymentMode: 'Finance (72 mo)',
      totalPrice: defaultTrim.cashPrice + defaultPaint.priceDelta + defaultInterior.priceDelta,
      monthlyEst: defaultTrim.monthlyEst,
      buyerName: 'Direct Inquiry',
      deliveryCity: 'Flexible / Hub Pickup',
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F8] text-[#111318]">
      <TopBar onQuickOrderClick={handleQuickWhatsAppOrder} />

      <main className="flex-1">
        <HeroSection onConfigureClick={scrollToConfigurator} />

        <ModelConfigurator
          selectedModelId={selectedModelId}
          onSelectModelId={setSelectedModelId}
          onSubmitOrder={setActiveOrder}
        />

        <InventorySection onReserveUnit={setActiveOrder} />

        <ConciergeProcessSection onSubmitTestDrive={setActiveOrder} />
      </main>

      <Footer />

      <MobileStickyBar
        activeModel={activeModel}
        onOrderClick={handleQuickWhatsAppOrder}
      />

      <WhatsAppOrderSheet
        order={activeOrder}
        onClose={() => setActiveOrder(null)}
      />
    </div>
  );
}
