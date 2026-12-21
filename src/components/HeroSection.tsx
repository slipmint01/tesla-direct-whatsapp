import {useState} from 'react';
import {ArrowDownRight, ChevronLeft, ChevronRight, Images, MessageCircle} from 'lucide-react';
import {LanguageCode} from '../data/globalMarkets';
import {HERO_SHOWCASE_SLIDES} from '../data/showroomGallery';
import {t} from '../data/translations';
import {ShowroomImage} from './ShowroomImage';

interface HeroSectionProps {
  onConfigureClick: () => void;
  language?: LanguageCode;
}

const PROOF_METRICS = [
  {
    value: '402 mi',
    label: 'Max EPA Range',
    context: 'Model S Dual Motor',
  },
  {
    value: '1.99 s',
    label: '0–60 mph Acceleration',
    context: 'Model S Plaid Tri-Motor',
  },
  {
    value: '19+',
    label: 'Supported Markets',
    context: 'Local & international sourcing',
  },
  {
    value: '4.9 / 5',
    label: 'Verified Buyer Rating',
    context: '1,240+ direct deliveries',
  },
];

export function HeroSection({onConfigureClick, language = 'en'}: HeroSectionProps) {
  const copy = t(language);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const activeSlide = HERO_SHOWCASE_SLIDES[activeSlideIndex] ?? HERO_SHOWCASE_SLIDES[0];

  function handlePrevSlide() {
    setActiveSlideIndex(
      (prev) => (prev - 1 + HERO_SHOWCASE_SLIDES.length) % HERO_SHOWCASE_SLIDES.length
    );
  }

  function handleNextSlide() {
    setActiveSlideIndex((prev) => (prev + 1) % HERO_SHOWCASE_SLIDES.length);
  }

  return (
    <section id="top" className="bg-[#0B0D10] text-white overflow-x-clip">
      <div className="relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 items-stretch">
          <div className="min-w-0 lg:col-span-5 px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20 flex flex-col justify-center relative z-10">
            <p className="text-xs font-medium tracking-wider uppercase text-[#A0A6B2] mb-3.5 sm:mb-4">
              {copy.hero.kicker}
            </p>

            <h1 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white headline-balance mb-4 sm:mb-5">
              {copy.hero.headline}
            </h1>

            <p className="text-[15px] sm:text-base leading-relaxed text-[#C7CCD6] max-w-md mb-7 sm:mb-8">
              {copy.hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={onConfigureClick}
                className="min-h-[48px] px-5 sm:px-6 py-3 rounded-xl bg-[#E82127] hover:bg-[#CF1B20] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.hero.ctaPrimary}</span>
              </button>

              <a
                href="#inventory"
                className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#E2E5EC] hover:text-white inline-flex items-center justify-center sm:justify-start gap-1.5 underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>{copy.hero.ctaSecondary}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#gallery"
                className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#C7CCD6] hover:text-white inline-flex items-center justify-center sm:justify-start gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <Images className="w-4 h-4 text-[#A0A6B2] shrink-0" aria-hidden="true" />
                <span>Showroom Gallery</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7 relative flex flex-col bg-[#0F1218]">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:flex-1 lg:min-h-[560px] w-full overflow-hidden">
              <ShowroomImage
                src={activeSlide.imageUrl}
                alt={activeSlide.alt}
                fallbackTitle={activeSlide.modelName}
                priority
                aspectWidth={1600}
                aspectHeight={900}
                className={`w-full h-full object-cover ${activeSlide.objectPosition || 'object-center'}`}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/70 via-[#0B0D10]/15 to-transparent sm:from-[#0B0D10]/90 sm:via-[#0B0D10]/20 lg:bg-gradient-to-r lg:from-[#0B0D10] lg:via-[#0B0D10]/25 lg:to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none hidden sm:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0D10]/90 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Responsive Hero Controls: cleanly stacked below image on mobile (<640px) so car is unobstructed, overlaid on >=640px */}
            <div className="bg-[#111419] sm:bg-transparent border-t border-white/10 sm:border-t-0 px-4 py-3 sm:p-0 sm:absolute sm:bottom-6 sm:left-6 sm:right-6 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-base font-bold text-white truncate">
                  {activeSlide.modelName}
                </p>
                <p className="text-xs text-[#C7CCD6] truncate">
                  {activeSlide.subtitle} ·{' '}
                  <span className="font-mono tabular-nums text-white/90">
                    {activeSlideIndex + 1} / {HERO_SHOWCASE_SLIDES.length}
                  </span>
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 min-w-0">
                <div className="flex items-center gap-1.5 bg-black/55 backdrop-blur-md p-1 rounded-xl border border-white/15 overflow-x-auto no-scrollbar max-w-full">
                  {HERO_SHOWCASE_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlideIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveSlideIndex(idx)}
                        aria-label={`View hero photograph: ${slide.modelName}`}
                        aria-pressed={isActive}
                        className={`relative w-12 h-9 sm:w-14 sm:h-10 rounded-lg overflow-hidden transition-opacity cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-white ${
                          isActive
                            ? 'ring-2 ring-white opacity-100'
                            : 'opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={slide.imageUrl}
                          alt=""
                          width={160}
                          height={90}
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous hero photograph"
                    className="min-h-[44px] min-w-[44px] rounded-xl bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next hero photograph"
                    className="min-h-[44px] min-w-[44px] rounded-xl bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column quantitative proof strip directly below hero */}
      <div className="border-t border-white/10 bg-[#111419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            {PROOF_METRICS.map((item) => (
              <div key={item.label} className="min-w-0 space-y-1">
                <dt className="text-xs font-medium text-[#9CA3AF]">{item.label}</dt>
                <dd className="font-mono text-xl sm:text-2xl font-semibold text-white tabular-nums tracking-tight">
                  {item.value}
                </dd>
                <dd className="text-xs text-[#7D8492]">{item.context}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
