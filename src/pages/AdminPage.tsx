import {FormEvent, useEffect, useState} from 'react';
import {onAuthStateChanged, signInWithPopup, signOut, User} from 'firebase/auth';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Lock,
  LogOut,
  MessageCircle,
  Save,
  ShieldAlert,
} from 'lucide-react';
import {AdminContentAnalyticsTab} from '../components/admin/AdminContentAnalyticsTab';
import {AdminGlobalWhatsAppTab} from '../components/admin/AdminGlobalWhatsAppTab';
import {AdminInventoryTab} from '../components/admin/AdminInventoryTab';
import {AdminOrdersTab} from '../components/admin/AdminOrdersTab';
import {buildWhatsAppOrderUrl, generateOrderRef, TESLA_MODELS} from '../data/teslaModels';
import {auth, BOOTSTRAPPED_ADMIN_EMAIL, googleProvider} from '../lib/firebase';
import {
  AdminInventoryUnit,
  ContentFaq,
  CustomerEnquiry,
  CustomerTestimonial,
  DEFAULT_FAQS,
  DEFAULT_GALLERY,
  DEFAULT_GLOBAL_CONFIG,
  DeliveryGalleryItem,
  fetchWhatsAppClicksForAdmin,
  GlobalConfig,
  subscribeToDeliveryGallery,
  subscribeToEnquiries,
  subscribeToTestimonials,
  WhatsAppClickEvent,
} from '../services/globalPlatformService';
import {
  DEFAULT_WHATSAPP_SETTINGS,
  ModelGuideKey,
  ModelGuideMap,
  sanitizePhoneDigits,
  saveWhatsAppSettings,
  validateWhatsAppSettingsInput,
  WhatsAppSettings,
} from '../services/whatsappSettings';

interface AdminPageProps {
  settings: WhatsAppSettings;
  globalConfig?: GlobalConfig;
  adminInventory?: AdminInventoryUnit[];
  faqs?: ContentFaq[];
  gallery?: DeliveryGalleryItem[];
  onNavigateHome: () => void;
}

type AdminTab = 'whatsapp' | 'global' | 'inventory' | 'orders' | 'analytics';

export function AdminPage({
  settings,
  globalConfig = DEFAULT_GLOBAL_CONFIG,
  adminInventory = [],
  faqs = DEFAULT_FAQS,
  gallery = DEFAULT_GALLERY,
  onNavigateHome,
}: AdminPageProps) {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('whatsapp');

  const [phoneInput, setPhoneInput] = useState(settings.displayPhone);
  const [conciergeLabel, setConciergeLabel] = useState(settings.conciergeLabel);
  const [modelGuides, setModelGuides] = useState<ModelGuideMap>(settings.modelGuides);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [adminTestimonials, setAdminTestimonials] = useState<CustomerTestimonial[]>([]);
  const [adminGallery, setAdminGallery] = useState<DeliveryGalleryItem[]>(gallery);
  const [clicks, setClicks] = useState<WhatsAppClickEvent[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    setPhoneInput(settings.displayPhone);
    setConciergeLabel(settings.conciergeLabel);
    setModelGuides(settings.modelGuides);
  }, [settings]);

  const isAuthorizedAdmin =
    Boolean(user) &&
    Boolean(user?.emailVerified) &&
    user?.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

  useEffect(() => {
    if (!isAuthorizedAdmin) return;

    const unsubEnquiries = subscribeToEnquiries(setEnquiries);
    const unsubTestimonials = subscribeToTestimonials(true, setAdminTestimonials);
    const unsubGallery = subscribeToDeliveryGallery(true, (items) => {
      setAdminGallery(items.length > 0 ? items : DEFAULT_GALLERY);
    });

    fetchWhatsAppClicksForAdmin()
      .then(setClicks)
      .catch(() => {});

    return () => {
      unsubEnquiries();
      unsubTestimonials();
      unsubGallery();
    };
  }, [isAuthorizedAdmin]);

  const sanitizedDigits = sanitizePhoneDigits(phoneInput);

  const previewSettings: WhatsAppSettings = {
    whatsappDigits: sanitizedDigits || settings.whatsappDigits,
    displayPhone: phoneInput.trim() || settings.displayPhone,
    conciergeLabel: conciergeLabel.trim() || settings.conciergeLabel,
    modelGuides,
  };

  const testWhatsAppUrl = buildWhatsAppOrderUrl(
    {
      referenceId: generateOrderRef(),
      source: 'configurator',
      modelId: 'model-y',
      modelName: 'Model Y',
      trimName: 'Long Range AWD',
      paintName: 'Stealth Grey',
      interiorName: 'All Black',
      paymentMode: 'Finance (72 mo)',
      totalPrice: 47990,
      monthlyEst: 629,
      buyerName: 'Test Customer',
      deliveryCity: 'San Francisco, CA',
    },
    previewSettings
  );

  async function handleGoogleSignIn() {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Unable to complete Google sign-in.'
      );
    }
  }

  async function handleSignOut() {
    await signOut(auth);
    setSaveMessage(null);
    setSaveError(null);
  }

  function handleGuideChange(modelId: ModelGuideKey, value: string) {
    setModelGuides((prev) => ({
      ...prev,
      [modelId]: value,
    }));
    if (saveMessage) setSaveMessage(null);
    if (saveError) setSaveError(null);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveMessage(null);
    setSaveError(null);

    if (!user?.email || !isAuthorizedAdmin) {
      setSaveError('You must be signed in as the verified showroom admin to save changes.');
      return;
    }

    const validationError = validateWhatsAppSettingsInput(
      phoneInput,
      phoneInput,
      conciergeLabel,
      modelGuides
    );
    if (validationError) {
      setSaveError(validationError);
      return;
    }

    setSaving(true);
    try {
      await saveWhatsAppSettings(
        {
          whatsappDigits: sanitizedDigits,
          displayPhone: phoneInput.trim(),
          conciergeLabel: conciergeLabel.trim(),
          modelGuides,
        },
        user.email
      );
      setSaveMessage(
        `Saved. Primary global WhatsApp routing now points to +${sanitizedDigits}.`
      );
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : 'Failed to save WhatsApp configuration.'
      );
    } finally {
      setSaving(false);
    }
  }

  function handleResetDefaults() {
    setPhoneInput(DEFAULT_WHATSAPP_SETTINGS.displayPhone);
    setConciergeLabel(DEFAULT_WHATSAPP_SETTINGS.conciergeLabel);
    setModelGuides(DEFAULT_WHATSAPP_SETTINGS.modelGuides);
    setSaveMessage(null);
    setSaveError(null);
  }

  const tabs: {id: AdminTab; label: string}[] = [
    {id: 'whatsapp', label: 'WhatsApp & Models'},
    {id: 'global', label: 'Global, Regions & Pricing'},
    {id: 'inventory', label: `Inventory (${adminInventory.length})`},
    {id: 'orders', label: `Orders (${enquiries.length})`},
    {id: 'analytics', label: 'Content & Analytics'},
  ];

  return (
    <div className="min-h-dvh bg-[#F7F7F8] text-[#111318] flex flex-col overflow-x-clip">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-black/8 pt-[env(safe-area-inset-top)] transform-gpu">
        <div className="max-w-6xl mx-auto min-h-14 md:min-h-16 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onNavigateHome}
            className="min-h-[44px] inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-[#111318] hover:text-[#E82127] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">Storefront</span>
            <span className="hidden sm:inline">Back to Storefront</span>
          </button>

          <span className="font-display text-xs sm:text-base font-bold tracking-[0.08em] sm:tracking-[0.1em] uppercase text-[#111318] truncate">
            Tesla Direct Admin
          </span>

          <div className="flex items-center shrink-0">
            {user ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="min-h-[44px] sm:min-h-[40px] px-2.5 sm:px-3.5 py-1.5 rounded-lg border border-black/15 hover:bg-black/5 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            ) : (
              <span className="font-mono text-xs text-[#646A78] whitespace-nowrap shrink-0">
                /admin
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 min-w-0 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {!authReady ? (
          <div className="bg-white rounded-2xl border border-black/8 p-8 text-center text-sm text-[#525866]">
            Checking admin session...
          </div>
        ) : !user ? (
          <div className="max-w-md mx-auto bg-white rounded-2xl border border-black/10 p-6 sm:p-8 space-y-5">
            <div className="w-11 h-11 rounded-xl bg-[#111318] text-white flex items-center justify-center">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#111318]">
                Admin Access Required
              </h1>
              <p className="text-sm text-[#525866] mt-1.5 leading-relaxed">
                Sign in with your authorized showroom owner account ({BOOTSTRAPPED_ADMIN_EMAIL}) to
                manage WhatsApp routing, global pricing, inventory, customer orders, and analytics.
              </p>
            </div>

            {authError && (
              <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3">
                {authError}
              </p>
            )}

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#111318] hover:bg-[#232731] active:scale-[0.98] text-white text-sm font-semibold transition-all cursor-pointer"
            >
              Sign in with Google
            </button>
          </div>
        ) : !isAuthorizedAdmin ? (
          <div className="max-w-md mx-auto bg-white rounded-2xl border border-black/10 p-6 sm:p-8 space-y-5">
            <div className="w-11 h-11 rounded-xl bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-[#111318]">
                Account Not Authorized
              </h1>
              <p className="text-sm text-[#525866] mt-1.5 leading-relaxed">
                Signed in as <span className="font-mono text-[#111318]">{user.email}</span>. Only{' '}
                <span className="font-mono text-[#111318]">{BOOTSTRAPPED_ADMIN_EMAIL}</span> can
                update storefront settings.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-black/15 hover:bg-black/5 text-sm font-semibold cursor-pointer"
            >
              Switch Account
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-[#5A606D] mb-1.5">
                  Global Showroom Operations Console
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318]">
                  Tesla Direct Management
                </h1>
              </div>

              <div className="text-xs text-[#525866] space-y-0.5">
                <p>
                  Primary link:{' '}
                  <span className="font-mono font-semibold text-[#111318]">
                    wa.me/{settings.whatsappDigits}
                  </span>
                </p>
                {settings.updatedAt && (
                  <p>
                    Last saved: {settings.updatedAt.toLocaleString()} ({settings.updatedBy})
                  </p>
                )}
              </div>
            </div>

            {/* Modular Admin Navigation Tabs */}
            <div
              role="tablist"
              aria-label="Admin Management Sections"
              className="flex items-center gap-1.5 p-1 bg-[#EAEAED] rounded-xl overflow-x-auto no-scrollbar"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                      active
                        ? 'bg-white text-[#111318] shadow-sm'
                        : 'text-[#525866] hover:text-[#111318]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeTab === 'whatsapp' && (
              <form
                onSubmit={handleSave}
                className="bg-white rounded-2xl border border-black/8 p-5 sm:p-8 space-y-6"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="admin-whatsapp-number"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#525866] mb-1.5"
                    >
                      Primary WhatsApp Sales Number (With Country Code)
                    </label>
                    <input
                      id="admin-whatsapp-number"
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => {
                        setPhoneInput(e.target.value);
                        setSaveMessage(null);
                        setSaveError(null);
                      }}
                      placeholder="+1 (415) 890-4210"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-black/15 bg-[#FAFAFB] font-mono text-sm text-[#111318] focus:outline-none focus:border-[#111318] focus:bg-white"
                    />
                    <p className="text-xs text-[#646A78] mt-1.5">
                      Target URL:{' '}
                      <span className="font-mono text-[#111318]">
                        https://wa.me/{sanitizedDigits || '...'}
                      </span>
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-concierge-label"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#525866] mb-1.5"
                    >
                      Sales Desk / Recipient Name
                    </label>
                    <input
                      id="admin-concierge-label"
                      type="text"
                      value={conciergeLabel}
                      onChange={(e) => {
                        setConciergeLabel(e.target.value);
                        setSaveMessage(null);
                        setSaveError(null);
                      }}
                      placeholder="Tesla Direct Concierge"
                      className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318] focus:outline-none focus:border-[#111318] focus:bg-white"
                    />
                    <p className="text-xs text-[#646A78] mt-1.5">
                      Included as fallback concierge label alongside regional desks.
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-black/8 space-y-4">
                  <div>
                    <h2 className="font-display text-base font-bold text-[#111318]">
                      Model-Specific Acquisition Details
                    </h2>
                    <p className="text-xs text-[#525866] mt-0.5">
                      Sent automatically inside the WhatsApp message explaining how to get each
                      specific model when a visitor clicks Order.
                    </p>
                  </div>

                  <div className="grid gap-4">
                    {TESLA_MODELS.map((model) => (
                      <div key={model.id}>
                        <div className="flex items-center justify-between mb-1">
                          <label
                            htmlFor={`guide-${model.id}`}
                            className="text-xs font-semibold text-[#111318]"
                          >
                            Tesla {model.name}
                          </label>
                          <span className="font-mono text-[11px] text-[#646A78] tabular-nums">
                            {modelGuides[model.id].length}/240
                          </span>
                        </div>
                        <textarea
                          id={`guide-${model.id}`}
                          rows={2}
                          maxLength={240}
                          value={modelGuides[model.id]}
                          onChange={(e) => handleGuideChange(model.id, e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 bg-[#FAFAFB] text-sm text-[#111318] focus:outline-none focus:border-[#111318] focus:bg-white resize-y"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {saveError && (
                  <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5">
                    {saveError}
                  </p>
                )}

                {saveMessage && (
                  <div className="text-xs text-[#166534] bg-[#F0FDF4] border border-[#BBF7D0] rounded-xl p-3.5 flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{saveMessage}</span>
                  </div>
                )}

                <div className="pt-4 border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="min-h-[48px] px-6 py-3 rounded-xl bg-[#111318] hover:bg-[#232731] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <Save className="w-4 h-4" aria-hidden="true" />
                      <span>{saving ? 'Saving...' : 'Save WhatsApp Settings'}</span>
                    </button>

                    <a
                      href={testWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Test WhatsApp Link</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="min-h-[44px] px-3 py-2 text-xs font-medium text-[#525866] hover:text-[#111318] cursor-pointer self-start sm:self-auto"
                  >
                    Reset Defaults
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'global' && (
              <AdminGlobalWhatsAppTab
                globalConfig={globalConfig}
                baseSettings={settings}
                adminEmail={user.email || BOOTSTRAPPED_ADMIN_EMAIL}
              />
            )}

            {activeTab === 'inventory' && (
              <AdminInventoryTab
                adminInventory={adminInventory}
                adminEmail={user.email || BOOTSTRAPPED_ADMIN_EMAIL}
              />
            )}

            {activeTab === 'orders' && <AdminOrdersTab enquiries={enquiries} />}

            {activeTab === 'analytics' && (
              <AdminContentAnalyticsTab
                enquiries={enquiries}
                clicks={clicks}
                testimonials={adminTestimonials}
                faqs={faqs}
                gallery={adminGallery}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}
