import {Bookmark, Globe, Heart} from 'lucide-react';
import {
  CountryCode,
  CurrencyCode,
  LanguageCode,
  SUPPORTED_COUNTRIES,
  SUPPORTED_CURRENCIES,
  SUPPORTED_LANGUAGES,
} from '../data/globalMarkets';
import {t} from '../data/translations';
import {GlobalConfig} from '../services/globalPlatformService';

interface GlobalContextBarProps {
  country: CountryCode;
  currency: CurrencyCode;
  language: LanguageCode;
  globalConfig: GlobalConfig;
  savedCount: number;
  favouritesCount: number;
  onChangeCountry: (code: CountryCode) => void;
  onChangeCurrency: (code: CurrencyCode) => void;
  onChangeLanguage: (code: LanguageCode) => void;
}

export function GlobalContextBar({
  country,
  currency,
  language,
  globalConfig,
  savedCount,
  favouritesCount,
  onChangeCountry,
  onChangeCurrency,
  onChangeLanguage,
}: GlobalContextBarProps) {
  const copy = t(language);

  const visibleCountries = SUPPORTED_COUNTRIES.filter((c) =>
    globalConfig.supportedCountries.includes(c.code)
  );
  const visibleCurrencies = SUPPORTED_CURRENCIES.filter((c) =>
    globalConfig.supportedCurrencies.includes(c.code)
  );
  const visibleLanguages = SUPPORTED_LANGUAGES.filter((l) =>
    globalConfig.supportedLanguages.includes(l.code)
  );

  return (
    <div className="bg-[#111419] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <div className="flex items-center gap-1.5 text-xs text-[#9CA3AF] min-w-0">
            <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <label htmlFor="global-country" className="sr-only">
              {copy.marketBar.destination}
            </label>
            <select
              id="global-country"
              value={country}
              onChange={(e) => onChangeCountry(e.target.value as CountryCode)}
              className="min-h-[42px] sm:min-h-[36px] max-w-[148px] sm:max-w-none px-2.5 py-1 rounded-lg bg-[#1A1E26] border border-white/15 text-xs font-medium text-white focus:outline-none focus:border-white cursor-pointer"
            >
              {(visibleCountries.length > 0 ? visibleCountries : SUPPORTED_COUNTRIES).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="global-currency" className="sr-only">
              {copy.marketBar.currency}
            </label>
            <select
              id="global-currency"
              value={currency}
              onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
              className="min-h-[42px] sm:min-h-[36px] px-2 py-1 rounded-lg bg-[#1A1E26] border border-white/15 text-xs font-mono font-medium text-white focus:outline-none focus:border-white cursor-pointer"
            >
              {(visibleCurrencies.length > 0 ? visibleCurrencies : SUPPORTED_CURRENCIES).map((cur) => (
                <option key={cur.code} value={cur.code}>
                  {cur.code} ({cur.symbol.trim()})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="global-language" className="sr-only">
              {copy.marketBar.language}
            </label>
            <select
              id="global-language"
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
              className="min-h-[42px] sm:min-h-[36px] max-w-[110px] sm:max-w-none px-2 py-1 rounded-lg bg-[#1A1E26] border border-white/15 text-xs font-medium text-white focus:outline-none focus:border-white cursor-pointer"
            >
              {(visibleLanguages.length > 0 ? visibleLanguages : SUPPORTED_LANGUAGES).map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName}
                </option>
              ))}
            </select>
          </div>

          {currency !== 'USD' && (
            <span className="hidden xl:inline text-[11px] text-[#9CA3AF]">
              {copy.marketBar.indicativeNotice}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3 text-xs">
          <a
            href="#saved-garage"
            className="min-h-[42px] sm:min-h-[36px] px-2 py-1 rounded-lg hover:bg-white/10 text-[#E5E7EB] hover:text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.marketBar.saved}</span>
            <span className="font-mono tabular-nums text-[#9CA3AF]">({savedCount})</span>
          </a>

          <a
            href="#saved-garage"
            className="min-h-[42px] sm:min-h-[36px] px-2 py-1 rounded-lg hover:bg-white/10 text-[#E5E7EB] hover:text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Heart className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copy.marketBar.favourites}</span>
            <span className="font-mono tabular-nums text-[#9CA3AF]">({favouritesCount})</span>
          </a>
        </div>
      </div>
    </div>
  );
}
