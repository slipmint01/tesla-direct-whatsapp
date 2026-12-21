import {useEffect, useMemo, useState} from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import {
  mapModelKeyToGuideId,
  mergeAdminAndCuratedGallery,
  ShowroomCategoryFilter,
  ShowroomGalleryPhoto,
  ShowroomModelFilter,
} from '../data/showroomGallery';
import {useScrollLock} from '../hooks/useScrollLock';
import {DeliveryGalleryItem} from '../services/globalPlatformService';
import {ModelGuideKey} from '../services/whatsappSettings';
import {ShowroomImage} from './ShowroomImage';

interface ShowroomGallerySectionProps {
  gallery: DeliveryGalleryItem[];
  title: string;
  onSelectModel?: (modelId: ModelGuideKey) => void;
}

const MODEL_FILTERS: ShowroomModelFilter[] = [
  'All',
  'Model 3',
  'Model Y',
  'Model S',
  'Model X',
  'Cybertruck',
];

const CATEGORY_FILTERS: ShowroomCategoryFilter[] = [
  'All',
  'Exterior',
  'Interior',
  'Details',
  'Lifestyle',
  'Deliveries',
];

export function ShowroomGallerySection({
  gallery,
  title,
  onSelectModel,
}: ShowroomGallerySectionProps) {
  const [modelFilter, setModelFilter] = useState<ShowroomModelFilter>('All');
  const [categoryFilter, setCategoryFilter] = useState<ShowroomCategoryFilter>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allPhotos = useMemo<ShowroomGalleryPhoto[]>(
    () => mergeAdminAndCuratedGallery(gallery),
    [gallery]
  );

  const filteredPhotos = useMemo(() => {
    return allPhotos.filter((photo) => {
      const matchesModel = modelFilter === 'All' || photo.modelKey === modelFilter;
      const matchesCategory = categoryFilter === 'All' || photo.category === categoryFilter;
      return matchesModel && matchesCategory;
    });
  }, [allPhotos, modelFilter, categoryFilter]);

  useEffect(() => {
    setActiveIndex(0);
  }, [modelFilter, categoryFilter]);

  const safeActiveIndex =
    filteredPhotos.length > 0 ? Math.min(activeIndex, filteredPhotos.length - 1) : 0;
  const featuredPhoto = filteredPhotos[safeActiveIndex] ?? null;

  useScrollLock(lightboxIndex !== null);

  useEffect(() => {
    if (lightboxIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight' && filteredPhotos.length > 0) {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft' && filteredPhotos.length > 0) {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const lightboxPhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  function stepFeatured(delta: number) {
    if (filteredPhotos.length === 0) return;
    setActiveIndex(
      (prev) => (prev + delta + filteredPhotos.length) % filteredPhotos.length
    );
  }

  function stepLightbox(delta: number) {
    if (filteredPhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null
        ? 0
        : (prev + delta + filteredPhotos.length) % filteredPhotos.length
    );
  }

  return (
    <div id="gallery" className="min-w-0 space-y-6 scroll-mt-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-2xl min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-[#5A606D] mb-2">
            Global Vehicle Photography &amp; Deliveries
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] headline-balance">
            {title}
          </h2>
          <p className="text-sm text-[#525866] mt-1.5">
            Explore exterior angles, minimalist cabin architecture, forged hardware details, and verified global handovers across every Tesla model.
          </p>
        </div>

        <p className="text-xs font-mono text-[#525866] tabular-nums whitespace-nowrap shrink-0">
          {filteredPhotos.length} {filteredPhotos.length === 1 ? 'photograph' : 'photographs'} shown
        </p>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 min-w-0">
        <div
          role="group"
          aria-label="Filter gallery by Tesla model"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0 max-w-full"
        >
          {MODEL_FILTERS.map((model) => {
            const active = modelFilter === model;
            return (
              <button
                key={model}
                type="button"
                onClick={() => setModelFilter(model)}
                aria-pressed={active}
                className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#111318] bg-[#111318] text-white'
                    : 'border-black/12 bg-white text-[#525866] hover:text-[#111318] hover:border-black/25'
                }`}
              >
                {model === 'All' ? 'All Models' : model}
              </button>
            );
          })}
        </div>

        <div
          role="group"
          aria-label="Filter gallery by photography category"
          className="flex items-center gap-1 p-1 bg-[#EAEAED] rounded-xl overflow-x-auto no-scrollbar self-start md:self-auto max-w-full"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                aria-pressed={active}
                className={`min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#111318] shadow-sm'
                    : 'text-[#525866] hover:text-[#111318]'
                }`}
              >
                {cat === 'All' ? 'All Shots' : cat}
              </button>
            );
          })}
        </div>
      </div>

      {filteredPhotos.length === 0 ? (
        <div className="bg-white rounded-2xl border border-black/8 p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-[#111318]">
            No showroom photographs match {modelFilter} · {categoryFilter}.
          </p>
          <button
            type="button"
            onClick={() => {
              setModelFilter('All');
              setCategoryFilter('All');
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#111318] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Gallery Filters
          </button>
        </div>
      ) : (
        <div className="space-y-5 min-w-0">
          {/* Featured Interactive Spotlight Stage */}
          {featuredPhoto && (
            <div className="bg-[#0B0D10] rounded-2xl border border-black/10 overflow-hidden">
              <div className="relative aspect-[4/3] sm:aspect-[16/9] max-h-[560px] w-full bg-[#111318] overflow-hidden">
                <ShowroomImage
                  src={featuredPhoto.imageUrl}
                  alt={`${featuredPhoto.title} — ${featuredPhoto.modelName} (${featuredPhoto.location})`}
                  fallbackTitle={featuredPhoto.modelName}
                  priority
                  aspectWidth={1600}
                  aspectHeight={1000}
                  className="w-full h-full object-cover object-center"
                />

                <div
                  className="pointer-events-none hidden sm:block absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-[#0B0D10]/20 to-transparent"
                  aria-hidden="true"
                />

                {/* Top-Right Fullscreen Button */}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(safeActiveIndex)}
                  aria-label="Open photograph in full-screen viewer"
                  className="absolute top-3 right-3 sm:top-5 sm:right-5 min-h-[44px] px-3 sm:px-3.5 py-2 rounded-xl bg-black/65 hover:bg-black/85 backdrop-blur-md border border-white/15 text-white text-xs font-semibold inline-flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Expand className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Full Screen</span>
                </button>

                {/* Prev / Next Controls */}
                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepFeatured(-1)}
                      aria-label="Previous gallery photograph"
                      className="absolute left-2.5 sm:left-5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-xl bg-black/60 hover:bg-black/85 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepFeatured(1)}
                      aria-label="Next gallery photograph"
                      className="absolute right-2.5 sm:right-5 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-xl bg-black/60 hover:bg-black/85 backdrop-blur-md border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Desktop Overlay Caption */}
                <div className="hidden sm:flex absolute inset-x-0 bottom-0 p-6 items-end justify-between gap-4">
                  <div className="max-w-2xl min-w-0 space-y-1">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#C7CCD6]">
                      {featuredPhoto.modelName} · {featuredPhoto.category} · {featuredPhoto.location}
                      {featuredPhoto.isAdminDelivery ? ' · Verified Handover' : ''}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                      {featuredPhoto.title}
                    </h3>
                    <p className="text-sm text-[#D1D5DB] line-clamp-2">
                      {featuredPhoto.caption}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs text-white/80 tabular-nums whitespace-nowrap">
                      {safeActiveIndex + 1} / {filteredPhotos.length}
                    </span>
                    {onSelectModel && (
                      <button
                        type="button"
                        onClick={() =>
                          onSelectModel(mapModelKeyToGuideId(featuredPhoto.modelKey))
                        }
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-white text-[#111318] hover:bg-[#F1F2F4] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Configure {featuredPhoto.modelKey}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile Caption Stack Below Image (prevents overlapping photo & arrows on 320-414px) */}
              <div className="sm:hidden p-4 bg-[#0B0D10] border-t border-white/10 space-y-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-wider text-[#A0A6B2]">
                    <span className="truncate">
                      {featuredPhoto.modelName} · {featuredPhoto.category}
                    </span>
                    <span className="font-mono tabular-nums text-white/85 shrink-0">
                      {safeActiveIndex + 1} / {filteredPhotos.length}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-white tracking-tight">
                    {featuredPhoto.title}
                  </h3>
                  <p className="text-xs text-[#C7CCD6] leading-relaxed">
                    {featuredPhoto.caption} ({featuredPhoto.location})
                  </p>
                </div>

                {onSelectModel && (
                  <button
                    type="button"
                    onClick={() =>
                      onSelectModel(mapModelKeyToGuideId(featuredPhoto.modelKey))
                    }
                    className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-white text-[#111318] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Configure {featuredPhoto.modelKey}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Synchronized Thumbnail Rail */}
              {filteredPhotos.length > 1 && (
                <div className="p-3 sm:p-4 bg-[#111419] border-t border-white/10">
                  <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
                    {filteredPhotos.map((photo, index) => {
                      const isCurrent = index === safeActiveIndex;
                      return (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          aria-label={`Preview ${photo.title}`}
                          aria-pressed={isCurrent}
                          className={`group relative w-24 sm:w-28 aspect-[4/3] rounded-lg overflow-hidden shrink-0 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                            isCurrent
                              ? 'ring-2 ring-[#E82127] opacity-100'
                              : 'opacity-60 hover:opacity-100'
                          }`}
                        >
                          <ShowroomImage
                            src={photo.imageUrl}
                            alt={photo.title}
                            fallbackTitle={photo.modelKey}
                            aspectWidth={320}
                            aspectHeight={240}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Responsive Showroom Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPhotos.map((photo, index) => {
              const isSelected = index === safeActiveIndex;
              return (
                <figure
                  key={photo.id}
                  className={`group min-w-0 bg-white rounded-2xl border overflow-hidden transition-colors duration-200 sm:hover:-translate-y-0.5 ${
                    isSelected ? 'border-[#111318]/35' : 'border-black/8 hover:border-black/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(index);
                      setLightboxIndex(index);
                    }}
                    aria-label={`Open full-screen view of ${photo.title}`}
                    className="relative block w-full aspect-[4/3] bg-[#161920] overflow-hidden cursor-pointer text-left"
                  >
                    <ShowroomImage
                      src={photo.imageUrl}
                      alt={`${photo.title} — ${photo.modelName}, ${photo.location}`}
                      fallbackTitle={photo.modelName}
                      aspectWidth={800}
                      aspectHeight={600}
                      className="w-full h-full object-cover transition-transform duration-300 sm:group-hover:scale-[1.03]"
                    />
                    <span
                      className="pointer-events-none absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/55 backdrop-blur-sm border border-white/15 text-white hidden sm:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>

                  <figcaption className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#646A78] truncate">
                        {photo.modelKey} · {photo.category}
                      </p>
                      <p className="font-display text-sm font-bold text-[#111318] mt-0.5 truncate">
                        {photo.title}
                      </p>
                      <p className="text-xs text-[#525866] mt-0.5 truncate">
                        {photo.location}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className="min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-lg border border-black/10 hover:border-black/25 text-xs font-semibold text-[#111318] shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      {isSelected ? 'Featured' : 'Preview'}
                    </button>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      )}

      {/* Full-Screen Lightbox Viewer (dvh + safe-area locked) */}
      {lightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen photograph: ${lightboxPhoto.title}`}
          className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden overscroll-contain bg-[#050608]/95 backdrop-blur-md flex flex-col justify-between pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top Lightbox Header */}
          <div
            className="flex items-center justify-between gap-3 text-white min-w-0 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs uppercase tracking-wider text-[#9CA3AF] truncate">
                {lightboxPhoto.modelName} · {lightboxPhoto.category} · {lightboxPhoto.location}
              </p>
              <h3 className="font-display text-sm sm:text-lg font-bold text-white truncate">
                {lightboxPhoto.title}
              </h3>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-mono text-xs text-[#C7CCD6] tabular-nums whitespace-nowrap">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close full-screen image viewer"
                className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative flex-1 min-h-0 flex items-center justify-center my-3 sm:my-4"
            onClick={(e) => e.stopPropagation()}
          >
            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous photograph"
                className="hidden sm:flex absolute left-2 z-10 min-h-[48px] min-w-[48px] rounded-xl bg-black/65 hover:bg-black border border-white/15 text-white items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div className="w-full h-full flex items-center justify-center sm:px-16">
              <img
                src={lightboxPhoto.imageUrl}
                alt={`${lightboxPhoto.title} — ${lightboxPhoto.modelName}`}
                referrerPolicy="no-referrer"
                decoding="async"
                className="max-h-[56dvh] sm:max-h-[70dvh] max-w-full w-auto h-auto object-contain rounded-xl shadow-2xl"
              />
            </div>

            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next photograph"
                className="hidden sm:flex absolute right-2 z-10 min-h-[48px] min-w-[48px] rounded-xl bg-black/65 hover:bg-black border border-white/15 text-white items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Bottom Caption, Mobile Navigation & Thumbnail Strip */}
          <div className="space-y-3 shrink-0 min-w-0" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <p className="text-xs sm:text-sm text-[#D1D5DB] max-w-3xl line-clamp-2">
                {lightboxPhoto.caption}
              </p>

              <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                {filteredPhotos.length > 1 && (
                  <div className="flex sm:hidden items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Previous photograph"
                      className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 border border-white/15 text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Next photograph"
                      className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 border border-white/15 text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {onSelectModel && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = mapModelKeyToGuideId(lightboxPhoto.modelKey);
                      setLightboxIndex(null);
                      onSelectModel(target);
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#E82127] hover:bg-[#CF1B20] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Configure {lightboxPhoto.modelKey}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {filteredPhotos.length > 1 && (
              <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
                {filteredPhotos.map((thumb, idx) => {
                  const active = idx === lightboxIndex;
                  return (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Jump to ${thumb.title}`}
                      className={`w-16 aspect-[4/3] rounded-lg overflow-hidden shrink-0 transition-opacity cursor-pointer ${
                        active ? 'ring-2 ring-[#E82127] opacity-100' : 'opacity-50 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={thumb.imageUrl}
                        alt=""
                        width={160}
                        height={120}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
