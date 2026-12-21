import {FormEvent, useState} from 'react';
import {ChevronDown, ChevronUp, Heart, MessageCircle, Trash2} from 'lucide-react';
import {
  CountryCode,
  CurrencyCode,
  formatConvertedPrice,
  getCountryByCode,
  LanguageCode,
} from '../data/globalMarkets';
import {t} from '../data/translations';
import {
  buildSmartWhatsAppUrl,
  formatCurrency,
  generateOrderRef,
  TESLA_MODELS,
} from '../data/teslaModels';
import {
  ContentFaq,
  CustomerTestimonial,
  DeliveryGalleryItem,
  GlobalConfig,
  resolveRegionalWhatsApp,
  SavedConfiguration,
  submitCustomerTestimonial,
} from '../services/globalPlatformService';
import {ModelGuideKey, WhatsAppSettings} from '../services/whatsappSettings';
import {ShowroomImage} from './ShowroomImage';

interface CustomerExperienceSectionProps {
  country: CountryCode;
  currency: CurrencyCode;
  language: LanguageCode;
  settings: WhatsAppSettings;
  globalConfig: GlobalConfig;
  savedConfigs: SavedConfiguration[];
  favourites: ModelGuideKey[];
  faqs: ContentFaq[];
  testimonials: CustomerTestimonial[];
  gallery: DeliveryGalleryItem[];
  onLoadSavedConfig: (modelId: ModelGuideKey) => void;
  onRemoveSavedConfig: (id: string) => void;
  onToggleFavourite: (modelId: ModelGuideKey) => void;
}

export function CustomerExperienceSection({
  country,
  currency,
  language,
  settings,
  globalConfig,
  savedConfigs,
  favourites,
  faqs,
  testimonials,
  gallery,
  onLoadSavedConfig,
  onRemoveSavedConfig,
  onToggleFavourite,
}: CustomerExperienceSectionProps) {
  const copy = t(language);
  const countryInfo = getCountryByCode(country);
  const regionalDesk = resolveRegionalWhatsApp(country, globalConfig, settings);

  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewCity, setReviewCity] = useState('');
  const [reviewModel, setReviewModel] = useState('Tesla Model Y');
  const [reviewQuote, setReviewQuote] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);

  async function handleReviewSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReviewError(null);
    if (
      reviewAuthor.trim().length < 2 ||
      reviewCity.trim().length < 2 ||
      reviewQuote.trim().length < 10
    ) {
      setReviewError('Enter your name, city/country, and a brief review (at least 10 characters).');
      return;
    }

    try {
      await submitCustomerTestimonial({
        author: reviewAuthor,
        cityCountry: reviewCity,
        vehicleModel: reviewModel,
        quote: reviewQuote,
      });
      setReviewSubmitted(true);
      setReviewAuthor('');
      setReviewCity('');
      setReviewQuote('');
    } catch (err) {
      setReviewError(err instanceof Error ? err.message : 'Unable to submit review.');
    }
  }

  const supportWhatsAppUrl = `https://wa.me/${regionalDesk.digits}?text=${encodeURIComponent(
    `Hello ${regionalDesk.deskName}, I need customer support regarding a Tesla purchase for ${countryInfo.name}.`
  )}`;

  return (
    <section
      id="saved-garage"
      className="py-12 sm:py-16 lg:py-20 bg-[#F7F7F8] border-t border-black/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Saved Configurations & Favourites */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-black/8 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#111318]">
                {copy.marketBar.saved} ({savedConfigs.length})
              </h2>
              <span className="text-xs text-[#646A78]">Stored locally for your return</span>
            </div>

            {savedConfigs.length === 0 ? (
              <p className="text-sm text-[#525866]">
                No saved configurations yet. Use &ldquo;Save Configuration&rdquo; in the vehicle
                configurator to keep your preferred build here.
              </p>
            ) : (
              <div className="space-y-3">
                {savedConfigs.map((item) => {
                  const waUrl = buildSmartWhatsAppUrl(
                    {
                      referenceId: generateOrderRef(),
                      source: 'configurator',
                      modelId: item.modelId,
                      modelName: item.modelName,
                      trimName: item.trimName,
                      paintName: item.paintName,
                      interiorName: item.interiorName,
                      paymentMode: 'Cash',
                      totalPrice: item.priceUsd,
                      monthlyEst: Math.round(item.priceUsd / 72),
                      buyerName: 'Returning Buyer',
                      deliveryCity: countryInfo.name,
                    },
                    settings,
                    {
                      destinationCountryName: countryInfo.name,
                      languageLabel: language.toUpperCase(),
                      currencyCode: currency,
                      convertedPriceLabel: formatConvertedPrice(
                        item.priceUsd,
                        currency,
                        globalConfig.exchangeRates
                      ),
                      modelYear: item.modelYear,
                      vehicleCondition: item.condition,
                      recipientDigits: regionalDesk.digits,
                      recipientDeskName: regionalDesk.deskName,
                    }
                  );

                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-black/8 bg-[#FAFAFB] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-display text-sm font-bold text-[#111318]">
                          {item.modelYear} Tesla {item.modelName} · {item.trimName}
                        </p>
                        <p className="text-xs text-[#525866] mt-0.5">
                          {item.paintName} · {item.interiorName} · {formatCurrency(item.priceUsd)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            onLoadSavedConfig(item.modelId);
                            document.getElementById('models')?.scrollIntoView({behavior: 'smooth'});
                          }}
                          className="min-h-[38px] px-3 py-1.5 rounded-lg border border-black/15 bg-white text-xs font-semibold text-[#111318] cursor-pointer"
                        >
                          Load
                        </button>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#15803D] text-white text-xs font-semibold inline-flex items-center gap-1"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Order</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => onRemoveSavedConfig(item.id)}
                          aria-label="Remove saved configuration"
                          className="min-h-[38px] min-w-[38px] rounded-lg hover:bg-black/5 flex items-center justify-center text-[#646A78] hover:text-[#B91C1C] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-black/8 p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#111318]">
              {copy.marketBar.favourites} ({favourites.length})
            </h2>

            {favourites.length === 0 ? (
              <p className="text-sm text-[#525866]">
                Tap &ldquo;Save to Favourites&rdquo; on any model to shortlist vehicles for quick
                comparison.
              </p>
            ) : (
              <div className="space-y-2.5">
                {favourites.map((favId) => {
                  const model = TESLA_MODELS.find((m) => m.id === favId);
                  if (!model) return null;
                  return (
                    <div
                      key={favId}
                      className="rounded-xl border border-black/8 bg-[#FAFAFB] px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-display text-sm font-bold text-[#111318]">
                          Tesla {model.name}
                        </p>
                        <p className="text-xs text-[#646A78] tabular-nums">
                          From {formatCurrency(model.trims[0].cashPrice)} USD
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onLoadSavedConfig(model.id);
                            document.getElementById('models')?.scrollIntoView({behavior: 'smooth'});
                          }}
                          className="min-h-[36px] px-3 py-1 rounded-lg border border-black/15 bg-white text-xs font-semibold cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFavourite(model.id)}
                          aria-label={`Remove Tesla ${model.name} from favourites`}
                          className="min-h-[36px] min-w-[36px] rounded-lg hover:bg-black/5 flex items-center justify-center text-[#E82127] cursor-pointer"
                        >
                          <Heart className="w-4 h-4 fill-current" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-4 border-t border-black/8 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5A606D]">
                {copy.experience.supportTitle}
              </p>
              <p className="text-xs text-[#525866]">
                {regionalDesk.deskName} · Support line:{' '}
                <span className="font-mono text-[#111318]">{regionalDesk.supportPhone}</span>
              </p>
              <a
                href={supportWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#111318] hover:bg-[#15803D] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat with Regional Support</span>
              </a>
            </div>
          </div>
        </div>

        {/* Global Delivery Gallery */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#111318]">
            {copy.experience.galleryTitle}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((item) => (
              <figure
                key={item.id}
                className="bg-white rounded-2xl border border-black/8 overflow-hidden"
              >
                <div className="aspect-[4/3] bg-[#161920]">
                  <ShowroomImage
                    src={item.imageUrl}
                    alt={`${item.title} — ${item.destination}`}
                    fallbackTitle={item.modelName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="font-display text-sm font-bold text-[#111318]">{item.title}</p>
                  <p className="text-xs text-[#646A78] mt-0.5">
                    {item.modelName} · {item.destination}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* FAQs + Moderated Customer Reviews */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#111318]">
              {copy.experience.faqTitle}
            </h2>
            <div className="space-y-2.5">
              {faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-xl border border-black/8 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full min-h-[48px] px-4 py-3 text-left flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div>
                        <span className="block text-[11px] font-medium text-[#646A78]">
                          {faq.category}
                        </span>
                        <span className="text-sm font-semibold text-[#111318]">{faq.question}</span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0 text-[#525866]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0 text-[#525866]" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-sm text-[#525866] leading-relaxed border-t border-black/6 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#111318]">
              {copy.experience.reviewsTitle}
            </h2>

            {testimonials.length > 0 && (
              <div className="space-y-3">
                {testimonials.map((rev) => (
                  <blockquote
                    key={rev.id}
                    className="bg-white rounded-xl border border-black/8 p-4 space-y-2"
                  >
                    <p className="text-sm text-[#1E222B] leading-relaxed">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                    <footer className="text-xs text-[#646A78]">
                      <span className="font-semibold text-[#111318]">{rev.author}</span> ·{' '}
                      {rev.cityCountry} · {rev.vehicleModel}
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}

            <form
              onSubmit={handleReviewSubmit}
              className="bg-white rounded-2xl border border-black/8 p-5 space-y-3.5"
            >
              <p className="font-display text-sm font-bold text-[#111318]">
                Submit a Delivery Review (Published After Moderation)
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  placeholder="Your Name"
                  className="min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
                />
                <input
                  type="text"
                  value={reviewCity}
                  onChange={(e) => setReviewCity(e.target.value)}
                  placeholder="City, Country"
                  className="min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
                />
              </div>
              <input
                type="text"
                value={reviewModel}
                onChange={(e) => setReviewModel(e.target.value)}
                placeholder="Vehicle Model (e.g. Tesla Model Y)"
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
              />
              <textarea
                rows={2}
                value={reviewQuote}
                onChange={(e) => setReviewQuote(e.target.value)}
                placeholder="Share your ordering or delivery experience..."
                className="w-full px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
              />
              {reviewError && <p className="text-xs text-[#B91C1C]">{reviewError}</p>}
              {reviewSubmitted && (
                <p className="text-xs text-[#166534]">
                  Thank you. Your review has been submitted for administrator moderation.
                </p>
              )}
              <button
                type="submit"
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#111318] text-white text-xs font-semibold cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
