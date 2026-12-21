import {useState} from 'react';
import {Check, Save} from 'lucide-react';
import {ORDER_STATUS_PIPELINE, OrderStatus} from '../../data/globalMarkets';
import {CustomerEnquiry, updateEnquiryStatus} from '../../services/globalPlatformService';

interface AdminOrdersTabProps {
  enquiries: CustomerEnquiry[];
}

export function AdminOrdersTab({enquiries}: AdminOrdersTabProps) {
  const [filterStatus, setFilterStatus] = useState<'ALL' | OrderStatus>('ALL');
  const [searchText, setSearchText] = useState('');
  const [editingDrafts, setEditingDrafts] = useState<
    Record<string, {status: OrderStatus; deliveryUpdate: string; internalNotes: string}>
  >({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  const visibleEnquiries = enquiries.filter((item) => {
    const matchesStatus = filterStatus === 'ALL' || item.status === filterStatus;
    const q = searchText.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.referenceId.toLowerCase().includes(q) ||
      item.customerName.toLowerCase().includes(q) ||
      item.destinationCountry.toLowerCase().includes(q) ||
      item.modelName.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  function getDraft(item: CustomerEnquiry) {
    return (
      editingDrafts[item.id] ?? {
        status: item.status,
        deliveryUpdate: item.deliveryUpdate,
        internalNotes: item.internalNotes,
      }
    );
  }

  function updateDraft(
    item: CustomerEnquiry,
    patch: Partial<{status: OrderStatus; deliveryUpdate: string; internalNotes: string}>
  ) {
    setEditingDrafts((prev) => ({
      ...prev,
      [item.id]: {
        ...getDraft(item),
        ...patch,
      },
    }));
  }

  async function handleSaveEnquiry(item: CustomerEnquiry) {
    const draft = getDraft(item);
    setSavingId(item.id);
    try {
      await updateEnquiryStatus(
        item,
        draft.status,
        draft.deliveryUpdate,
        draft.internalNotes
      );
      setSavedId(item.id);
      setTimeout(() => setSavedId(null), 2000);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-black/8 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111318]">
            Customer Enquiries &amp; Order Tracking Pipeline ({enquiries.length})
          </h2>
          <p className="text-xs text-[#525866]">
            WhatsApp enquiries stay at Enquiry received until manually verified and advanced here.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search Ref, Customer, Country..."
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-black/15 bg-[#FAFAFB] text-xs"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as 'ALL' | OrderStatus)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-black/15 bg-[#FAFAFB] text-xs font-medium"
          >
            <option value="ALL">All Statuses</option>
            {ORDER_STATUS_PIPELINE.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      {visibleEnquiries.length === 0 ? (
        <div className="bg-white rounded-2xl border border-black/8 p-8 text-center text-sm text-[#525866]">
          No customer enquiries match your current filter.
        </div>
      ) : (
        <div className="space-y-4">
          {visibleEnquiries.map((item) => {
            const draft = getDraft(item);
            return (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-black/8 p-5 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/6 pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-sm font-bold text-[#111318]">
                        {item.referenceId}
                      </span>
                      <span className="font-mono text-xs text-[#525866]">
                        PIN: {item.verificationCode}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                        {item.pathway}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#111318] mt-1">
                      {item.modelYear} Tesla {item.modelName} ({item.trimName} · {item.condition})
                    </p>
                    <p className="text-xs text-[#525866]">
                      {item.paintName} · {item.interiorName} · Origin: {item.originMarket} →{' '}
                      {item.deliveryCity}, {item.destinationCountry}
                    </p>
                  </div>

                  <div className="text-right text-xs text-[#525866]">
                    <p className="font-semibold text-[#111318]">{item.customerName}</p>
                    <p className="font-mono">{item.customerContact}</p>
                    <p>
                      {item.currency} · {item.language.toUpperCase()}
                    </p>
                  </div>
                </div>

                {item.notes && (
                  <p className="text-xs text-[#373B45] bg-[#FAFAFB] rounded-lg px-3 py-2 border border-black/6">
                    <span className="font-semibold">Customer Notes:</span> {item.notes}
                  </p>
                )}

                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-[#525866] mb-1">
                      Order Status (12-Stage Pipeline)
                    </label>
                    <select
                      value={draft.status}
                      onChange={(e) =>
                        updateDraft(item, {status: e.target.value as OrderStatus})
                      }
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-xs font-semibold text-[#111318]"
                    >
                      {ORDER_STATUS_PIPELINE.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#525866] mb-1">
                      Customer-Visible Delivery Update
                    </label>
                    <input
                      type="text"
                      value={draft.deliveryUpdate}
                      onChange={(e) => updateDraft(item, {deliveryUpdate: e.target.value})}
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#525866] mb-1">
                      Private Admin Internal Notes
                    </label>
                    <input
                      type="text"
                      value={draft.internalNotes}
                      onChange={(e) => updateDraft(item, {internalNotes: e.target.value})}
                      placeholder="VIN, broker contact, wire ref..."
                      className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-xs"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-[#646A78]">
                    {item.createdAt ? `Logged ${item.createdAt.toLocaleString()}` : ''}
                  </span>
                  <button
                    type="button"
                    disabled={savingId === item.id}
                    onClick={() => handleSaveEnquiry(item)}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-[#111318] hover:bg-[#232731] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {savedId === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
                        <span>Synced to Tracker</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{savingId === item.id ? 'Updating...' : 'Update Order & Tracker'}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
