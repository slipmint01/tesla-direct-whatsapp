import {useState} from 'react';
import {MessageCircle} from 'lucide-react';
import {
  buildWhatsAppOrderUrl,
  formatCurrency,
  generateOrderRef,
  InventoryUnit,
  READY_INVENTORY,
  VehicleCategory,
} from '../data/teslaModels';
import {WhatsAppSettings} from '../services/whatsappSettings';
import {ShowroomImage} from './ShowroomImage';

interface InventorySectionProps {
  settings: WhatsAppSettings;
}

const FILTER_OPTIONS: ('All' | VehicleCategory)[] = ['All', 'Sedan', 'SUV', 'Truck'];

export function InventorySection({settings}: InventorySectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<'All' | VehicleCategory>('All');

  const filteredUnits =
    categoryFilter === 'All'
      ? READY_INVENTORY
      : READY_INVENTORY.filter((unit) => unit.category === categoryFilter);

  function getUnitWhatsAppUrl(unit: InventoryUnit): string {
    return buildWhatsAppOrderUrl(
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
        deliveryCity: unit.location.replace(' Hub', ''),
        stockCode: unit.stockCode,
      },
      settings
    );
  }

  return (
    <section id="inventory" className="py-12 sm:py-16 lg:py-20 bg-white border-t border-black/6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#5A606D] mb-2">
              02. Immediate Delivery Inventory
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] headline-balance">
              Pre-inspected units ready for 48–72 hour dispatch
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter inventory by body style"
            className="flex items-center gap-1 p-1 bg-[#F1F2F4] rounded-xl self-start sm:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = categoryFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCategoryFilter(option)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUnits.map((unit) => (
            <article
              key={unit.id}
              className="group bg-[#FAFAFB] rounded-2xl border border-black/8 overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div>
                <div className="aspect-[4/3] w-full bg-[#161920] overflow-hidden">
                  <ShowroomImage
                    src={unit.image}
                    alt={`${unit.year} Tesla ${unit.modelName} ${unit.trimName} in ${unit.paintName}`}
                    fallbackTitle={`Tesla ${unit.modelName}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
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
                    {unit.paintName} · {unit.interiorName} · {unit.odometerMiles} mi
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
                <div>
                  <p className="font-mono text-base font-bold text-[#111318] tabular-nums">
                    {formatCurrency(unit.price)}
                  </p>
                  <p className="text-xs text-[#646A78] tabular-nums">
                    {formatCurrency(unit.monthlyEst)}/mo · {unit.location}
                  </p>
                </div>

                <a
                  href={getUnitWhatsAppUrl(unit)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#111318] hover:bg-[#15803D] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111318]"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Order</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
