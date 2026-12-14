import {FormEvent, useState} from 'react';
import {Check, ChevronDown, ChevronUp, MessageCircle} from 'lucide-react';
import {
  buildWhatsAppMessage,
  formatCurrency,
  generateOrderRef,
  OrderDraft,
  TESLA_MODELS,
  TeslaModel,
} from '../data/teslaModels';
import {ShowroomImage} from './ShowroomImage';

interface ModelConfiguratorProps {
  selectedModelId: string;
  onSelectModelId: (modelId: string) => void;
  onSubmitOrder: (order: OrderDraft) => void;
}

export function ModelConfigurator({
  selectedModelId,
  onSelectModelId,
  onSubmitOrder,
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

  const [paymentMode, setPaymentMode] = useState<'Cash' | 'Finance (72 mo)'>('Finance (72 mo)');
  const [buyerName, setBuyerName] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [tradeInNote, setTradeInNote] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [errors, setErrors] = useState<{buyerName?: string; deliveryCity?: string}>({});

  const trimIndex = trimIndices[activeModel.id] ?? 0;
  const paintIndex = paintIndices[activeModel.id] ?? 0;
  const interiorIndex = interiorIndices[activeModel.id] ?? 0;

  const activeTrim = activeModel.trims[trimIndex] ?? activeModel.trims[0];
  const activePaint = activeModel.paints[paintIndex] ?? activeModel.paints[0];
  const activeInterior = activeModel.interiors[interiorIndex] ?? activeModel.interiors[0];

  const totalCashPrice =
    activeTrim.cashPrice + activePaint.priceDelta + activeInterior.priceDelta;
  const optionMonthlyDelta = Math.round(
    ((activePaint.priceDelta + activeInterior.priceDelta) / 72) * 1.12
  );
  const totalMonthlyEst = activeTrim.monthlyEst + optionMonthlyDelta;

  const previewDraft: OrderDraft = {
    referenceId: 'TD-2026-PREVIEW',
    source: 'configurator',
    modelName: activeModel.name,
    trimName: activeTrim.name,
    paintName: activePaint.name,
    interiorName: activeInterior.name,
    paymentMode,
    totalPrice: totalCashPrice,
    monthlyEst: totalMonthlyEst,
    buyerName: buyerName.trim() || 'Your Name',
    deliveryCity: deliveryCity.trim() || 'Your City',
    tradeInNote: tradeInNote.trim() || undefined,
  };

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: {buyerName?: string; deliveryCity?: string} = {};

    if (buyerName.trim().length < 2) {
      nextErrors.buyerName = 'Enter your name so our concierge can address your quote.';
    }
    if (deliveryCity.trim().length < 2) {
      nextErrors.deliveryCity = 'Enter your delivery city or ZIP code.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmitOrder({
      ...previewDraft,
      referenceId: generateOrderRef(),
      buyerName: buyerName.trim(),
      deliveryCity: deliveryCity.trim(),
    });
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
              Select your Tesla and send the spec to WhatsApp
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
          <div className="lg:col-span-7 space-y-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-black/8 overflow-hidden">
              <div className="aspect-[4/3] w-full bg-[#161920] relative overflow-hidden">
                <ShowroomImage
                  src={activeModel.image}
                  alt={`Tesla ${activeModel.name} in ${activePaint.name}`}
                  fallbackTitle={`Tesla ${activeModel.name}`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-6 border-t border-black/6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111318]">
                      Tesla {activeModel.name}
                    </h3>
                    <p className="text-sm text-[#525866] mt-1">{activeModel.tagline}</p>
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
              </div>
            </div>
          </div>

          {/* Contiguous Purchase & WhatsApp Order Module */}
          <form
            onSubmit={handleFormSubmit}
            noValidate
            className="lg:col-span-5 bg-white rounded-2xl border border-black/8 p-5 sm:p-6 space-y-6"
          >
            {/* Payment Toggle */}
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-black/8">
              <div>
                <p className="text-xs text-[#646A78]">
                  {paymentMode === 'Cash' ? 'Vehicle Cash Price' : 'Estimated 72-mo Finance'}
                </p>
                <p className="font-mono text-2xl sm:text-3xl font-bold text-[#111318] tabular-nums mt-0.5">
                  {paymentMode === 'Cash'
                    ? formatCurrency(totalCashPrice)
                    : `${formatCurrency(totalMonthlyEst)}/mo`}
                </p>
                <p className="text-xs text-[#646A78] tabular-nums mt-0.5">
                  {paymentMode === 'Cash'
                    ? `Or ${formatCurrency(totalMonthlyEst)}/mo est. finance`
                    : `${formatCurrency(totalCashPrice)} cash price`}
                </p>
              </div>

              <div className="flex p-1 bg-[#F1F2F4] rounded-lg shrink-0">
                {(['Finance (72 mo)', 'Cash'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPaymentMode(mode)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-md text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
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
              <div className="flex items-center gap-3 pt-1">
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

            {/* Buyer Quick Info */}
            <div className="space-y-3 pt-4 border-t border-black/8">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="buyer-name"
                    className="block text-xs font-medium text-[#373B45] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="buyer-name"
                    type="text"
                    value={buyerName}
                    onChange={(e) => {
                      setBuyerName(e.target.value);
                      if (errors.buyerName) setErrors((prev) => ({...prev, buyerName: undefined}));
                    }}
                    placeholder="Alex Morgan"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318] placeholder:text-[#8B919E] focus:outline-none focus:border-[#111318] focus:bg-white"
                  />
                  {errors.buyerName && (
                    <p className="text-xs text-[#B91C1C] mt-1">{errors.buyerName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="delivery-city"
                    className="block text-xs font-medium text-[#373B45] mb-1"
                  >
                    Delivery City
                  </label>
                  <input
                    id="delivery-city"
                    type="text"
                    value={deliveryCity}
                    onChange={(e) => {
                      setDeliveryCity(e.target.value);
                      if (errors.deliveryCity)
                        setErrors((prev) => ({...prev, deliveryCity: undefined}));
                    }}
                    placeholder="Austin, TX"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318] placeholder:text-[#8B919E] focus:outline-none focus:border-[#111318] focus:bg-white"
                  />
                  {errors.deliveryCity && (
                    <p className="text-xs text-[#B91C1C] mt-1">{errors.deliveryCity}</p>
                  )}
                </div>
              </div>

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
            </div>

            {/* Live WhatsApp Message Preview Toggle */}
            <div className="border border-black/8 rounded-xl bg-[#FAFAFB]">
              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                className="w-full min-h-[44px] px-3.5 py-2.5 flex items-center justify-between text-xs font-medium text-[#4A4F59] hover:text-[#111318] cursor-pointer"
              >
                <span>Preview WhatsApp order message</span>
                {showPreview ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              {showPreview && (
                <pre className="px-3.5 pb-3.5 text-xs font-mono text-[#373B45] whitespace-pre-wrap leading-relaxed border-t border-black/6 pt-3">
                  {buildWhatsAppMessage(previewDraft)}
                </pre>
              )}
            </div>

            <button
              type="submit"
              className="w-full min-h-[50px] px-5 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Order {activeModel.name} on WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
