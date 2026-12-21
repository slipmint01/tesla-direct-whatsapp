import {FormEvent, useEffect, useState} from 'react';
import {Check, Globe, Save} from 'lucide-react';
import {
  CountryCode,
  CurrencyCode,
  LanguageCode,
  SUPPORTED_COUNTRIES,
  SUPPORTED_CURRENCIES,
  SUPPORTED_LANGUAGES,
} from '../../data/globalMarkets';
import {TESLA_MODELS} from '../../data/teslaModels';
import {
  GlobalConfig,
  ModelPricingEntry,
  RegionalDeskKey,
  saveGlobalConfig,
} from '../../services/globalPlatformService';
import {
  ModelGuideKey,
  sanitizePhoneDigits,
  WhatsAppSettings,
} from '../../services/whatsappSettings';

interface AdminGlobalWhatsAppTabProps {
  globalConfig: GlobalConfig;
  baseSettings: WhatsAppSettings;
  adminEmail: string;
}

const DESK_LABELS: {key: RegionalDeskKey; label: string}[] = [
  {key: 'global', label: 'Global Enquiries Desk (Central Override — Optional)'},
  {key: 'northAmerica', label: 'North America Desk'},
  {key: 'europe', label: 'Europe & UK Desk'},
  {key: 'asiaPacific', label: 'Asia-Pacific Desk'},
  {key: 'other', label: 'Other International Desk'},
];

export function AdminGlobalWhatsAppTab({
  globalConfig,
  baseSettings,
  adminEmail,
}: AdminGlobalWhatsAppTabProps) {
  const [draft, setDraft] = useState<GlobalConfig>(globalConfig);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDraft(globalConfig);
  }, [globalConfig]);

  function toggleCountry(code: CountryCode) {
    setDraft((prev) => {
      const exists = prev.supportedCountries.includes(code);
      if (exists && prev.supportedCountries.length <= 1) return prev;
      return {
        ...prev,
        supportedCountries: exists
          ? prev.supportedCountries.filter((c) => c !== code)
          : [...prev.supportedCountries, code],
      };
    });
  }

  function toggleCurrency(code: CurrencyCode) {
    setDraft((prev) => {
      const exists = prev.supportedCurrencies.includes(code);
      if (exists && prev.supportedCurrencies.length <= 1) return prev;
      return {
        ...prev,
        supportedCurrencies: exists
          ? prev.supportedCurrencies.filter((c) => c !== code)
          : [...prev.supportedCurrencies, code],
      };
    });
  }

  function toggleLanguage(code: LanguageCode) {
    setDraft((prev) => {
      const exists = prev.supportedLanguages.includes(code);
      if (exists && prev.supportedLanguages.length <= 1) return prev;
      return {
        ...prev,
        supportedLanguages: exists
          ? prev.supportedLanguages.filter((l) => l !== code)
          : [...prev.supportedLanguages, code],
      };
    });
  }

  function updateRegionField(
    region: RegionalDeskKey,
    field: 'displayPhone' | 'deskName' | 'supportPhone' | 'guideNote',
    value: string
  ) {
    setDraft((prev) => {
      const current = prev.regionalWhatsApp[region];
      const nextDisplay = field === 'displayPhone' ? value : current.displayPhone;
      return {
        ...prev,
        regionalWhatsApp: {
          ...prev.regionalWhatsApp,
          [region]: {
            ...current,
            [field]: value,
            digits:
              field === 'displayPhone'
                ? nextDisplay.trim()
                  ? sanitizePhoneDigits(nextDisplay)
                  : ''
                : current.digits,
          },
        },
      };
    });
  }

  function updatePricing(
    modelId: ModelGuideKey,
    field: keyof ModelPricingEntry,
    value: number
  ) {
    setDraft((prev) => ({
      ...prev,
      marketPricing: {
        ...prev.marketPricing,
        [modelId]: {
          ...prev.marketPricing[modelId],
          [field]: Number.isFinite(value) ? value : 0,
        },
      },
    }));
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setError(null);
    setSaving(true);

    try {
      await saveGlobalConfig(draft, adminEmail);
      setMessage('Global marketplace, regional WhatsApp numbers, exchange rates, and landed-cost pricing saved.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save global settings.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {/* Regional WhatsApp Numbers */}
      <section className="bg-white rounded-2xl border border-black/8 p-5 sm:p-7 space-y-5">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-[#111318]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#111318]">
              Regional WhatsApp Desks &amp; Support Contacts
            </h2>
          </div>
          <p className="text-xs text-[#525866] leading-relaxed">
            All worldwide enquiries route by default to your central WhatsApp number in{' '}
            <span className="font-semibold text-[#111318]">WhatsApp &amp; Models</span> (
            <span className="font-mono text-[#111318]">{baseSettings.displayPhone}</span>). Leave
            regional numbers and support fields blank unless you want a region-specific override.
          </p>
        </div>

        <div className="grid gap-4">
          {DESK_LABELS.map(({key, label}) => {
            const entry = draft.regionalWhatsApp[key];
            return (
              <div
                key={key}
                className="rounded-xl border border-black/10 bg-[#FAFAFB] p-4 space-y-3"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[#111318]">
                  {label}
                </p>
                <div className="grid sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-[#525866] mb-1">
                      Sales WhatsApp Number (Optional)
                    </label>
                    <input
                      type="tel"
                      value={entry.displayPhone}
                      onChange={(e) => updateRegionField(key, 'displayPhone', e.target.value)}
                      placeholder={`Blank → central (${baseSettings.displayPhone})`}
                      className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-black/15 bg-white font-mono text-xs text-[#111318] placeholder:text-[#8B919E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#525866] mb-1">
                      Desk Name
                    </label>
                    <input
                      type="text"
                      value={entry.deskName}
                      onChange={(e) => updateRegionField(key, 'deskName', e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-black/15 bg-white text-xs text-[#111318]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#525866] mb-1">
                      Customer Support Contact (Optional)
                    </label>
                    <input
                      type="text"
                      value={entry.supportPhone}
                      onChange={(e) => updateRegionField(key, 'supportPhone', e.target.value)}
                      placeholder={`Blank → central (${baseSettings.displayPhone})`}
                      className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-black/15 bg-white font-mono text-xs text-[#111318] placeholder:text-[#8B919E]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#525866] mb-1">
                    Regional Guidance Note
                  </label>
                  <input
                    type="text"
                    value={entry.guideNote}
                    onChange={(e) => updateRegionField(key, 'guideNote', e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-black/15 bg-white text-xs text-[#111318]"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Defaults, Supported Markets, Exchange Rates */}
      <section className="bg-white rounded-2xl border border-black/8 p-5 sm:p-7 space-y-6">
        <h2 className="font-display text-lg font-bold text-[#111318]">
          Global Defaults, Markets &amp; Exchange Rates
        </h2>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Default Country</label>
            <select
              value={draft.defaultCountry}
              onChange={(e) =>
                setDraft((p) => ({...p, defaultCountry: e.target.value as CountryCode}))
              }
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
            >
              {SUPPORTED_COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Default Currency</label>
            <select
              value={draft.defaultCurrency}
              onChange={(e) =>
                setDraft((p) => ({...p, defaultCurrency: e.target.value as CurrencyCode}))
              }
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
            >
              {SUPPORTED_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">Default Language</label>
            <select
              value={draft.defaultLanguage}
              onChange={(e) =>
                setDraft((p) => ({...p, defaultLanguage: e.target.value as LanguageCode}))
              }
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318]"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
            Active Destinations ({draft.supportedCountries.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {SUPPORTED_COUNTRIES.map((c) => {
              const active = draft.supportedCountries.includes(c.code);
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => toggleCountry(c.code)}
                  className={`min-h-[36px] px-3 py-1 rounded-lg border text-xs font-medium cursor-pointer ${
                    active
                      ? 'bg-[#111318] text-white border-[#111318]'
                      : 'bg-white text-[#525866] border-black/15'
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
              Enabled Currencies
            </p>
            <div className="flex flex-wrap gap-2">
              {SUPPORTED_CURRENCIES.map((c) => {
                const active = draft.supportedCurrencies.includes(c.code);
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => toggleCurrency(c.code)}
                    className={`min-h-[36px] px-3 py-1 rounded-lg border text-xs font-mono font-semibold cursor-pointer ${
                      active
                        ? 'bg-[#111318] text-white border-[#111318]'
                        : 'bg-white text-[#525866] border-black/15'
                    }`}
                  >
                    {c.code}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
              Enabled Languages
            </p>
            <div className="flex flex-wrap gap-2">
              {SUPPORTED_LANGUAGES.map((l) => {
                const active = draft.supportedLanguages.includes(l.code);
                return (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => toggleLanguage(l.code)}
                    className={`min-h-[36px] px-3 py-1 rounded-lg border text-xs font-medium cursor-pointer ${
                      active
                        ? 'bg-[#111318] text-white border-[#111318]'
                        : 'bg-white text-[#525866] border-black/15'
                    }`}
                  >
                    {l.nativeName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Indicative Exchange Rates per 1 USD */}
        <div className="space-y-3 pt-4 border-t border-black/8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#525866]">
            Exchange Rates (Relative to 1 USD)
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
            {SUPPORTED_CURRENCIES.map((cur) => (
              <div key={cur.code}>
                <label className="block font-mono text-[11px] font-semibold text-[#525866] mb-1">
                  {cur.code}
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={draft.exchangeRates[cur.code] ?? 1}
                  disabled={cur.code === 'USD'}
                  onChange={(e) =>
                    setDraft((p) => ({
                      ...p,
                      exchangeRates: {
                        ...p.exchangeRates,
                        [cur.code]: Math.max(0.01, Number(e.target.value) || 1),
                      },
                    }))
                  }
                  className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-black/15 bg-[#FAFAFB] font-mono text-xs text-[#111318] disabled:opacity-50"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Per-Model Pricing & Landed-Cost Components */}
      <section className="bg-white rounded-2xl border border-black/8 p-5 sm:p-7 space-y-5">
        <div>
          <h2 className="font-display text-lg font-bold text-[#111318]">
            Model Pricing &amp; Landed-Cost Estimator Components (USD)
          </h2>
          <p className="text-xs text-[#525866] mt-0.5">
            Used across the storefront configurator and international landed-cost estimator.
          </p>
        </div>

        <div className="grid gap-4">
          {TESLA_MODELS.map((model) => {
            const p = draft.marketPricing[model.id as ModelGuideKey];
            return (
              <div
                key={model.id}
                className="rounded-xl border border-black/10 bg-[#FAFAFB] p-4 space-y-3"
              >
                <p className="text-sm font-bold text-[#111318]">Tesla {model.name}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  <div>
                    <label className="block text-[11px] text-[#525866] mb-1">Base USD</label>
                    <input
                      type="number"
                      value={p.baseUsdOverride}
                      onChange={(e) =>
                        updatePricing(model.id as ModelGuideKey, 'baseUsdOverride', Number(e.target.value))
                      }
                      className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-black/15 bg-white font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#525866] mb-1">Shipping Est.</label>
                    <input
                      type="number"
                      value={p.shippingEstimateUsd}
                      onChange={(e) =>
                        updatePricing(model.id as ModelGuideKey, 'shippingEstimateUsd', Number(e.target.value))
                      }
                      className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-black/15 bg-white font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#525866] mb-1">Duty / Tax (%)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={p.taxDutyPercent}
                      onChange={(e) =>
                        updatePricing(model.id as ModelGuideKey, 'taxDutyPercent', Number(e.target.value))
                      }
                      className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-black/15 bg-white font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#525866] mb-1">Clearing Fee</label>
                    <input
                      type="number"
                      value={p.clearingFeeUsd}
                      onChange={(e) =>
                        updatePricing(model.id as ModelGuideKey, 'clearingFeeUsd', Number(e.target.value))
                      }
                      className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-black/15 bg-white font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#525866] mb-1">Local Delivery</label>
                    <input
                      type="number"
                      value={p.localDeliveryUsd}
                      onChange={(e) =>
                        updatePricing(model.id as ModelGuideKey, 'localDeliveryUsd', Number(e.target.value))
                      }
                      className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-black/15 bg-white font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#525866] mb-1">Other Fees</label>
                    <input
                      type="number"
                      value={p.otherFeesUsd}
                      onChange={(e) =>
                        updatePricing(model.id as ModelGuideKey, 'otherFeesUsd', Number(e.target.value))
                      }
                      className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-black/15 bg-white font-mono text-xs"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* International Sourcing Guidance */}
      <section className="bg-white rounded-2xl border border-black/8 p-5 sm:p-7 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#111318]">
          International Sourcing Notes
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">
              Default Origin Market
            </label>
            <input
              type="text"
              value={draft.sourcingConfig.defaultOriginMarket}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  sourcingConfig: {...p.sourcingConfig, defaultOriginMarket: e.target.value},
                }))
              }
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">
              Shipping Duration Note
            </label>
            <input
              type="text"
              value={draft.sourcingConfig.shippingDurationNote}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  sourcingConfig: {...p.sourcingConfig, shippingDurationNote: e.target.value},
                }))
              }
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">
              Import Documentation Note
            </label>
            <input
              type="text"
              value={draft.sourcingConfig.importDocsNote}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  sourcingConfig: {...p.sourcingConfig, importDocsNote: e.target.value},
                }))
              }
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#525866] mb-1">
              Customs &amp; Registration Guidance
            </label>
            <input
              type="text"
              value={draft.sourcingConfig.customsSupportNote}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  sourcingConfig: {...p.sourcingConfig, customsSupportNote: e.target.value},
                }))
              }
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm"
            />
          </div>
        </div>
      </section>

      {error && (
        <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5">
          {error}
        </p>
      )}
      {message && (
        <div className="text-xs text-[#166534] bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-3.5 flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={saving}
        className="min-h-[48px] px-6 py-3 rounded-xl bg-[#111318] hover:bg-[#232731] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
      >
        <Save className="w-4 h-4" aria-hidden="true" />
        <span>{saving ? 'Saving Global Settings...' : 'Save Global Settings & Pricing'}</span>
      </button>
    </form>
  );
}
