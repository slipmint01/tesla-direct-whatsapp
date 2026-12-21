import {FormEvent, useState} from 'react';
import {Plus, Trash2} from 'lucide-react';
import {CountryCode, SUPPORTED_COUNTRIES} from '../../data/globalMarkets';
import {formatCurrency, TESLA_MODELS} from '../../data/teslaModels';
import {
  AdminInventoryUnit,
  deleteAdminInventoryUnit,
  saveAdminInventoryUnit,
} from '../../services/globalPlatformService';
import {ModelGuideKey} from '../../services/whatsappSettings';

interface AdminInventoryTabProps {
  adminInventory: AdminInventoryUnit[];
  adminEmail: string;
}

export function AdminInventoryTab({adminInventory, adminEmail}: AdminInventoryTabProps) {
  const [stockCode, setStockCode] = useState('TD-EU-2041');
  const [modelId, setModelId] = useState<ModelGuideKey>('model-y');
  const [trimName, setTrimName] = useState('Long Range AWD');
  const [paintName, setPaintName] = useState('Quicksilver');
  const [interiorName, setInteriorName] = useState('All Black');
  const [year, setYear] = useState(2026);
  const [odometerMiles, setOdometerMiles] = useState(14);
  const [rangeMiles, setRangeMiles] = useState(311);
  const [zeroToSixty, setZeroToSixty] = useState('4.6 s');
  const [deliveryWindow, setDeliveryWindow] = useState('48–72h Dispatch');
  const [location, setLocation] = useState('Munich Hub');
  const [marketCountry, setMarketCountry] = useState<CountryCode>('DE');
  const [originCountry, setOriginCountry] = useState('Germany (Giga Berlin)');
  const [condition, setCondition] = useState<'New' | 'Pre-Owned' | 'Certified'>('New');
  const [availability, setAvailability] = useState('Ready for Dispatch');
  const [price, setPrice] = useState(49990);
  const [monthlyEst, setMonthlyEst] = useState(659);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  async function handleAddUnit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMsg(null);
    setSaving(true);
    const model = TESLA_MODELS.find((m) => m.id === modelId) ?? TESLA_MODELS[0];

    try {
      await saveAdminInventoryUnit(
        {
          id: `unit-${stockCode.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now()}`,
          stockCode,
          modelId,
          modelName: model.name,
          category: model.category,
          trimName,
          paintName,
          interiorName,
          year,
          odometerMiles,
          rangeMiles,
          zeroToSixty,
          deliveryWindow,
          location,
          marketCountry,
          originCountry,
          condition,
          availability,
          price,
          monthlyEst,
          image: model.image,
        },
        adminEmail
      );
      setStatusMsg(`Added ${stockCode} to live storefront inventory.`);
      setStockCode(`TD-${marketCountry}-${Math.floor(1000 + Math.random() * 9000)}`);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Unable to save inventory unit.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleAddUnit}
        className="bg-white rounded-2xl border border-black/8 p-5 sm:p-7 space-y-5"
      >
        <h2 className="font-display text-lg font-bold text-[#111318]">
          Add Inventory Vehicle (Local or International Stock)
        </h2>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Stock Code</label>
            <input
              type="text"
              required
              value={stockCode}
              onChange={(e) => setStockCode(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] font-mono text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Model</label>
            <select
              value={modelId}
              onChange={(e) => setModelId(e.target.value as ModelGuideKey)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            >
              {TESLA_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  Tesla {m.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Trim</label>
            <input
              type="text"
              required
              value={trimName}
              onChange={(e) => setTrimName(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Market Assignment</label>
            <select
              value={marketCountry}
              onChange={(e) => setMarketCountry(e.target.value as CountryCode)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            >
              {SUPPORTED_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Origin Country</label>
            <input
              type="text"
              required
              value={originCountry}
              onChange={(e) => setOriginCountry(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Condition</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value as 'New' | 'Pre-Owned' | 'Certified')}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            >
              <option value="New">New</option>
              <option value="Certified">Certified</option>
              <option value="Pre-Owned">Pre-Owned</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Availability</label>
            <input
              type="text"
              required
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-6 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Year</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Miles</label>
            <input
              type="number"
              value={odometerMiles}
              onChange={(e) => setOdometerMiles(Number(e.target.value))}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Range (mi)</label>
            <input
              type="number"
              value={rangeMiles}
              onChange={(e) => setRangeMiles(Number(e.target.value))}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">0–60 mph</label>
            <input
              type="text"
              value={zeroToSixty}
              onChange={(e) => setZeroToSixty(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Price (USD)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Est. Monthly</label>
            <input
              type="number"
              value={monthlyEst}
              onChange={(e) => setMonthlyEst(Number(e.target.value))}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] font-mono text-sm"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Paint</label>
            <input
              type="text"
              value={paintName}
              onChange={(e) => setPaintName(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Interior</label>
            <input
              type="text"
              value={interiorName}
              onChange={(e) => setInteriorName(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Hub Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Dispatch Window</label>
            <input
              type="text"
              value={deliveryWindow}
              onChange={(e) => setDeliveryWindow(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>
        </div>

        {statusMsg && (
          <p className="text-xs text-[#166534] bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-3">
            {statusMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-[#232731] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{saving ? 'Adding Vehicle...' : 'Publish Inventory Unit'}</span>
        </button>
      </form>

      <section className="bg-white rounded-2xl border border-black/8 p-5 sm:p-7 space-y-4">
        <h3 className="font-display text-base font-bold text-[#111318]">
          Database-Managed Inventory ({adminInventory.length})
        </h3>

        {adminInventory.length === 0 ? (
          <p className="text-xs text-[#525866]">
            No custom Firestore units added yet. Built-in default showroom units remain active on the storefront.
          </p>
        ) : (
          <div className="space-y-3">
            {adminInventory.map((unit) => (
              <div
                key={unit.id}
                className="rounded-xl border border-black/10 p-4 flex flex-wrap items-center justify-between gap-3 bg-[#FAFAFB]"
              >
                <div>
                  <p className="text-sm font-bold text-[#111318]">
                    <span className="font-mono text-xs text-[#525866] mr-2">{unit.stockCode}</span>
                    {unit.year} Tesla {unit.modelName} — {unit.trimName}
                  </p>
                  <p className="text-xs text-[#525866] mt-0.5">
                    {unit.condition} · Market: {unit.marketCountry} · Origin: {unit.originCountry} ·{' '}
                    <span className="font-mono font-semibold text-[#111318]">
                      {formatCurrency(unit.price)}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => deleteAdminInventoryUnit(unit.id)}
                  className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#FECACA] text-[#B91C1C] hover:bg-[#FEF2F2] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
