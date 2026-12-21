import {FormEvent, useState} from 'react';
import {Check, Plus, Trash2} from 'lucide-react';
import {getRegionLabel, ORDER_STATUS_PIPELINE} from '../../data/globalMarkets';
import {SHOWROOM_ASSET_PRESETS} from '../../data/showroomGallery';
import {ShowroomImage} from '../ShowroomImage';
import {
  ContentFaq,
  CustomerEnquiry,
  CustomerTestimonial,
  deleteDeliveryGalleryItem,
  deleteFaqItem,
  deleteTestimonial,
  DeliveryGalleryItem,
  moderateTestimonial,
  saveDeliveryGalleryItem,
  saveFaqItem,
  WhatsAppClickEvent,
} from '../../services/globalPlatformService';

interface AdminContentAnalyticsTabProps {
  enquiries: CustomerEnquiry[];
  clicks: WhatsAppClickEvent[];
  testimonials: CustomerTestimonial[];
  faqs: ContentFaq[];
  gallery: DeliveryGalleryItem[];
}

export function AdminContentAnalyticsTab({
  enquiries,
  clicks,
  testimonials,
  faqs,
  gallery,
}: AdminContentAnalyticsTabProps) {
  const [faqCategory, setFaqCategory] = useState('International Sourcing');
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');

  const [galTitle, setGalTitle] = useState('');
  const [galDest, setGalDest] = useState('');
  const [galModel, setGalModel] = useState('Model Y');
  const [galImageUrl, setGalImageUrl] = useState('/src/assets/images/tesla_model_y_1797266069774.jpg');

  const confirmedStatuses = new Set(ORDER_STATUS_PIPELINE.slice(5));
  const confirmedCount = enquiries.filter((e) => confirmedStatuses.has(e.status)).length;
  const conversionRate =
    enquiries.length > 0 ? Math.round((confirmedCount / enquiries.length) * 100) : 0;

  const byCountry = new Map<string, number>();
  const byModel = new Map<string, number>();
  const byRegion = new Map<string, number>();

  enquiries.forEach((e) => {
    byCountry.set(e.destinationCountry, (byCountry.get(e.destinationCountry) || 0) + 1);
    byModel.set(e.modelName, (byModel.get(e.modelName) || 0) + 1);
    byRegion.set(e.region, (byRegion.get(e.region) || 0) + 1);
  });

  clicks.forEach((c) => {
    byRegion.set(c.region, (byRegion.get(c.region) || 0) + 1);
  });

  async function handleAddFaq(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (faqQuestion.trim().length < 5 || faqAnswer.trim().length < 5) return;
    await saveFaqItem({
      id: `faq-${Date.now()}`,
      category: faqCategory,
      question: faqQuestion,
      answer: faqAnswer,
    });
    setFaqQuestion('');
    setFaqAnswer('');
  }

  async function handleAddGallery(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (galTitle.trim().length < 3 || galDest.trim().length < 2) return;
    await saveDeliveryGalleryItem({
      id: `gal-${Date.now()}`,
      title: galTitle,
      destination: galDest,
      modelName: galModel,
      imageUrl: galImageUrl,
      published: true,
    });
    setGalTitle('');
    setGalDest('');
  }

  return (
    <div className="space-y-8">
      {/* Analytics Overview */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-[#111318]">
          Global Marketplace Analytics
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-black/8 p-5">
            <p className="text-xs text-[#646A78]">Total Enquiries</p>
            <p className="font-mono text-3xl font-bold text-[#111318] tabular-nums mt-1">
              {enquiries.length}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-black/8 p-5">
            <p className="text-xs text-[#646A78]">WhatsApp Clicks</p>
            <p className="font-mono text-3xl font-bold text-[#111318] tabular-nums mt-1">
              {clicks.length}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-black/8 p-5">
            <p className="text-xs text-[#646A78]">Confirmed Orders</p>
            <p className="font-mono text-3xl font-bold text-[#15803D] tabular-nums mt-1">
              {confirmedCount}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-black/8 p-5">
            <p className="text-xs text-[#646A78]">Confirmed Conversion</p>
            <p className="font-mono text-3xl font-bold text-[#111318] tabular-nums mt-1">
              {conversionRate}%
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-black/8 p-5 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
              Enquiries by Country
            </h3>
            {byCountry.size === 0 ? (
              <p className="text-xs text-[#646A78]">No country enquiries recorded yet.</p>
            ) : (
              [...byCountry.entries()]
                .sort((a, b) => b[1] - a[1])
                .slice(0, 6)
                .map(([name, count]) => (
                  <div key={name} className="flex justify-between text-xs py-1 border-b border-black/6">
                    <span>{name}</span>
                    <span className="font-mono font-bold tabular-nums">{count}</span>
                  </div>
                ))
            )}
          </div>

          <div className="bg-white rounded-2xl border border-black/8 p-5 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
              Most Requested Models
            </h3>
            {byModel.size === 0 ? (
              <p className="text-xs text-[#646A78]">No model enquiries recorded yet.</p>
            ) : (
              [...byModel.entries()]
                .sort((a, b) => b[1] - a[1])
                .map(([name, count]) => (
                  <div key={name} className="flex justify-between text-xs py-1 border-b border-black/6">
                    <span>Tesla {name}</span>
                    <span className="font-mono font-bold tabular-nums">{count}</span>
                  </div>
                ))
            )}
          </div>

          <div className="bg-white rounded-2xl border border-black/8 p-5 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
              Activity by Region
            </h3>
            {byRegion.size === 0 ? (
              <p className="text-xs text-[#646A78]">No regional clicks or enquiries yet.</p>
            ) : (
              [...byRegion.entries()]
                .sort((a, b) => b[1] - a[1])
                .map(([region, count]) => (
                  <div key={region} className="flex justify-between text-xs py-1 border-b border-black/6">
                    <span>{getRegionLabel(region as 'northAmerica' | 'europe' | 'asiaPacific' | 'other')}</span>
                    <span className="font-mono font-bold tabular-nums">{count}</span>
                  </div>
                ))
            )}
          </div>
        </div>
      </section>

      {/* Customer Reviews Moderation */}
      <section className="bg-white rounded-2xl border border-black/8 p-5 sm:p-7 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#111318]">
          Customer Reviews Moderation ({testimonials.length})
        </h2>
        {testimonials.length === 0 ? (
          <p className="text-xs text-[#646A78]">No customer-submitted reviews yet.</p>
        ) : (
          <div className="space-y-3">
            {testimonials.map((rev) => (
              <div
                key={rev.id}
                className="rounded-xl border border-black/10 bg-[#FAFAFB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm text-[#111318]">&ldquo;{rev.quote}&rdquo;</p>
                  <p className="text-xs text-[#525866] mt-1">
                    {rev.author} · {rev.cityCountry} · {rev.vehicleModel} ·{' '}
                    <span className={rev.approved ? 'text-[#15803D] font-semibold' : 'text-[#B45309] font-semibold'}>
                      {rev.approved ? 'Approved (Public)' : 'Pending Moderation'}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => moderateTestimonial(rev.id, !rev.approved)}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-black/15 bg-white hover:bg-black/5 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{rev.approved ? 'Hide' : 'Approve'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTestimonial(rev.id)}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#FECACA] text-[#B91C1C] hover:bg-[#FEF2F2] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* FAQs Management */}
      <section className="bg-white rounded-2xl border border-black/8 p-5 sm:p-7 space-y-5">
        <h2 className="font-display text-lg font-bold text-[#111318]">
          Storefront FAQs Manager ({faqs.length})
        </h2>

        <form onSubmit={handleAddFaq} className="grid sm:grid-cols-3 gap-3 bg-[#FAFAFB] p-4 rounded-xl border border-black/8">
          <input
            type="text"
            value={faqCategory}
            onChange={(e) => setFaqCategory(e.target.value)}
            placeholder="Category"
            className="min-h-[40px] px-3 py-2 rounded-lg border border-black/15 bg-white text-xs"
          />
          <input
            type="text"
            required
            value={faqQuestion}
            onChange={(e) => setFaqQuestion(e.target.value)}
            placeholder="FAQ Question"
            className="sm:col-span-2 min-h-[40px] px-3 py-2 rounded-lg border border-black/15 bg-white text-xs"
          />
          <textarea
            rows={2}
            required
            value={faqAnswer}
            onChange={(e) => setFaqAnswer(e.target.value)}
            placeholder="FAQ Answer"
            className="sm:col-span-3 px-3 py-2 rounded-lg border border-black/15 bg-white text-xs"
          />
          <button
            type="submit"
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#111318] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add FAQ</span>
          </button>
        </form>

        <div className="space-y-2.5">
          {faqs.map((faq) => (
            <div key={faq.id} className="rounded-xl border border-black/10 p-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#525866]">
                  {faq.category}
                </p>
                <p className="text-sm font-semibold text-[#111318]">{faq.question}</p>
                <p className="text-xs text-[#525866] mt-1">{faq.answer}</p>
              </div>
              {faq.id.startsWith('faq-') && faq.updatedAt && (
                <button
                  type="button"
                  onClick={() => deleteFaqItem(faq.id)}
                  className="min-h-[36px] px-2.5 py-1 rounded-lg border border-[#FECACA] text-[#B91C1C] text-xs cursor-pointer shrink-0"
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Delivery Gallery Management */}
      <section className="bg-white rounded-2xl border border-black/8 p-5 sm:p-7 space-y-5">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111318]">
            Delivery Gallery Manager ({gallery.length})
          </h2>
          <p className="text-xs text-[#525866] mt-1">
            Published photos appear automatically inside the storefront Global Showroom &amp; Delivery Gallery.
          </p>
        </div>

        <form onSubmit={handleAddGallery} className="bg-[#FAFAFB] p-4 rounded-xl border border-black/8 grid lg:grid-cols-12 gap-4 items-start">
          <div className="min-w-0 lg:col-span-8 grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={galTitle}
              onChange={(e) => setGalTitle(e.target.value)}
              placeholder="Title (e.g. Model Y Performance Handover)"
              className="min-h-[40px] px-3 py-2 rounded-lg border border-black/15 bg-white text-xs"
            />
            <input
              type="text"
              required
              value={galDest}
              onChange={(e) => setGalDest(e.target.value)}
              placeholder="Destination (e.g. Oslo, Norway)"
              className="min-h-[40px] px-3 py-2 rounded-lg border border-black/15 bg-white text-xs"
            />
            <select
              value={galModel}
              onChange={(e) => setGalModel(e.target.value)}
              aria-label="Select Tesla model"
              className="min-h-[40px] px-3 py-2 rounded-lg border border-black/15 bg-white text-xs"
            >
              <option value="Model 3">Model 3</option>
              <option value="Model Y">Model Y</option>
              <option value="Model S">Model S</option>
              <option value="Model S Plaid">Model S Plaid</option>
              <option value="Model X">Model X</option>
              <option value="Model X Plaid">Model X Plaid</option>
              <option value="Cybertruck">Cybertruck</option>
            </select>
            <select
              value=""
              onChange={(e) => {
                const chosen = SHOWROOM_ASSET_PRESETS.find((p) => p.imageUrl === e.target.value);
                if (chosen) {
                  setGalImageUrl(chosen.imageUrl);
                  setGalModel(chosen.modelName);
                }
              }}
              aria-label="Pick a built-in Tesla showroom photo"
              className="min-h-[40px] px-3 py-2 rounded-lg border border-black/15 bg-white text-xs text-[#111318]"
            >
              <option value="">Choose built-in Tesla photo preset...</option>
              {SHOWROOM_ASSET_PRESETS.map((preset) => (
                <option key={preset.imageUrl} value={preset.imageUrl}>
                  {preset.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              value={galImageUrl}
              onChange={(e) => setGalImageUrl(e.target.value)}
              placeholder="Image Path / HTTPS URL"
              className="sm:col-span-2 min-h-[40px] px-3 py-2 rounded-lg border border-black/15 bg-white font-mono text-xs"
            />
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="min-h-[40px] px-4 py-2 rounded-lg bg-[#111318] hover:bg-[#1E222B] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Photo to Gallery</span>
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-4 space-y-1.5">
            <p className="text-[11px] font-medium text-[#525866]">Live Thumbnail Preview</p>
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#161920] border border-black/10">
              <ShowroomImage
                src={galImageUrl}
                alt="New gallery photo preview"
                fallbackTitle={galModel}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </form>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gallery.map((photo) => (
            <div key={photo.id} className="rounded-xl border border-black/10 overflow-hidden bg-[#FAFAFB] flex flex-col">
              <div className="aspect-[4/3] bg-[#161920]">
                <ShowroomImage
                  src={photo.imageUrl}
                  alt={photo.title}
                  fallbackTitle={photo.modelName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#111318] truncate">{photo.title}</p>
                  <p className="text-[11px] text-[#525866] truncate">
                    {photo.modelName} · {photo.destination}
                  </p>
                </div>
                {photo.createdAt && (
                  <button
                    type="button"
                    onClick={() => deleteDeliveryGalleryItem(photo.id)}
                    className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#FECACA] text-[#B91C1C] text-xs cursor-pointer shrink-0"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
