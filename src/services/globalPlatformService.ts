import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  CountryCode,
  CurrencyCode,
  getCountryByCode,
  LanguageCode,
  OrderStatus,
  RegionKey,
  SUPPORTED_COUNTRIES,
  SUPPORTED_CURRENCIES,
  SUPPORTED_LANGUAGES,
} from '../data/globalMarkets';
import {db, handleFirestoreError, OperationType} from '../lib/firebase';
import {
  DEFAULT_WHATSAPP_SETTINGS,
  ModelGuideKey,
  sanitizePhoneDigits,
  WHATSAPP_DIGITS_REGEX,
  WhatsAppSettings,
} from './whatsappSettings';

export type RegionalDeskKey = 'global' | RegionKey;

export interface RegionalWhatsAppEntry {
  digits: string;
  displayPhone: string;
  deskName: string;
  supportPhone: string;
  guideNote: string;
}

export interface ModelPricingEntry {
  baseUsdOverride: number;
  shippingEstimateUsd: number;
  taxDutyPercent: number;
  clearingFeeUsd: number;
  localDeliveryUsd: number;
  otherFeesUsd: number;
}

export interface SourcingConfig {
  defaultOriginMarket: string;
  shippingDurationNote: string;
  importDocsNote: string;
  customsSupportNote: string;
}

export interface GlobalConfig {
  defaultCountry: CountryCode;
  defaultLanguage: LanguageCode;
  defaultCurrency: CurrencyCode;
  supportedCountries: CountryCode[];
  supportedLanguages: LanguageCode[];
  supportedCurrencies: CurrencyCode[];
  regionalWhatsApp: Record<RegionalDeskKey, RegionalWhatsAppEntry>;
  exchangeRates: Record<CurrencyCode, number>;
  marketPricing: Record<ModelGuideKey, ModelPricingEntry>;
  sourcingConfig: SourcingConfig;
  updatedAt?: Date | null;
  updatedBy?: string;
}

export interface AdminInventoryUnit {
  id: string;
  stockCode: string;
  modelId: ModelGuideKey;
  modelName: string;
  category: 'Sedan' | 'SUV' | 'Truck';
  trimName: string;
  paintName: string;
  interiorName: string;
  year: number;
  odometerMiles: number;
  rangeMiles: number;
  zeroToSixty: string;
  deliveryWindow: string;
  location: string;
  marketCountry: CountryCode;
  originCountry: string;
  condition: 'New' | 'Pre-Owned' | 'Certified';
  availability: string;
  price: number;
  monthlyEst: number;
  image: string;
  updatedAt?: Date | null;
  updatedBy?: string;
}

export interface CustomerEnquiry {
  id: string;
  referenceId: string;
  verificationCode: string;
  pathway: 'local' | 'international' | 'configurator' | 'test-drive';
  modelId: ModelGuideKey;
  modelName: string;
  modelYear: number;
  trimName: string;
  paintName: string;
  interiorName: string;
  condition: string;
  originMarket: string;
  destinationCountry: string;
  region: RegionKey;
  currency: CurrencyCode;
  language: LanguageCode;
  customerName: string;
  customerContact: string;
  deliveryCity: string;
  notes: string;
  status: OrderStatus;
  deliveryUpdate: string;
  internalNotes: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface OrderTrackingRecord {
  referenceId: string;
  modelName: string;
  trimName: string;
  originMarket: string;
  destinationCountry: string;
  status: OrderStatus;
  deliveryUpdate: string;
  updatedAt: Date | null;
}

export interface CustomerTestimonial {
  id: string;
  author: string;
  cityCountry: string;
  vehicleModel: string;
  quote: string;
  approved: boolean;
  createdAt: Date | null;
}

export interface ContentFaq {
  id: string;
  category: string;
  question: string;
  answer: string;
  updatedAt?: Date | null;
}

export interface DeliveryGalleryItem {
  id: string;
  title: string;
  destination: string;
  modelName: string;
  imageUrl: string;
  published: boolean;
  createdAt?: Date | null;
}

export interface WhatsAppClickEvent {
  id: string;
  modelId: string;
  countryCode: string;
  region: RegionKey;
  source: string;
  createdAt: Date | null;
}

export interface SavedConfiguration {
  id: string;
  modelId: ModelGuideKey;
  modelName: string;
  trimName: string;
  paintName: string;
  interiorName: string;
  modelYear: number;
  condition: string;
  countryCode: CountryCode;
  currency: CurrencyCode;
  priceUsd: number;
  savedAt: string;
}

export const DEFAULT_GLOBAL_CONFIG: GlobalConfig = {
  defaultCountry: 'US',
  defaultLanguage: 'en',
  defaultCurrency: 'USD',
  supportedCountries: SUPPORTED_COUNTRIES.map((c) => c.code),
  supportedLanguages: SUPPORTED_LANGUAGES.map((l) => l.code),
  supportedCurrencies: SUPPORTED_CURRENCIES.map((c) => c.code),
  regionalWhatsApp: {
    global: {
      digits: '',
      displayPhone: '',
      deskName: 'Global Enquiries Desk',
      supportPhone: '',
      guideNote: 'Global allocation confirmation, VIN check, and logistics scheduling.',
    },
    northAmerica: {
      digits: '',
      displayPhone: '',
      deskName: 'North America Sales Desk',
      supportPhone: '',
      guideNote: 'NACS vehicles ready for US/Canada hub pickup or enclosed home delivery.',
    },
    europe: {
      digits: '',
      displayPhone: '',
      deskName: 'Europe & UK Sales Desk',
      supportPhone: '',
      guideNote: 'EU/UK CCS2 specification check, CoC documentation, and VAT/customs guidance.',
    },
    asiaPacific: {
      digits: '',
      displayPhone: '',
      deskName: 'Asia-Pacific Sales Desk',
      supportPhone: '',
      guideNote: 'RHD/LHD market specification, port clearance, and local registration dossier.',
    },
    other: {
      digits: '',
      displayPhone: '',
      deskName: 'International Export Desk',
      supportPhone: '',
      guideNote: 'International sourcing, Ro-Ro/container sea freight, and pre-shipment inspection.',
    },
  },
  exchangeRates: {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    CAD: 1.38,
    AUD: 1.53,
    CHF: 0.88,
    JPY: 154,
    CNY: 7.24,
    SGD: 1.34,
  },
  marketPricing: {
    'model-3': {
      baseUsdOverride: 42490,
      shippingEstimateUsd: 1850,
      taxDutyPercent: 12,
      clearingFeeUsd: 750,
      localDeliveryUsd: 450,
      otherFeesUsd: 250,
    },
    'model-y': {
      baseUsdOverride: 44990,
      shippingEstimateUsd: 1950,
      taxDutyPercent: 12,
      clearingFeeUsd: 750,
      localDeliveryUsd: 450,
      otherFeesUsd: 250,
    },
    'model-s': {
      baseUsdOverride: 79990,
      shippingEstimateUsd: 2400,
      taxDutyPercent: 15,
      clearingFeeUsd: 950,
      localDeliveryUsd: 600,
      otherFeesUsd: 350,
    },
    'model-x': {
      baseUsdOverride: 79990,
      shippingEstimateUsd: 2600,
      taxDutyPercent: 15,
      clearingFeeUsd: 950,
      localDeliveryUsd: 600,
      otherFeesUsd: 350,
    },
    cybertruck: {
      baseUsdOverride: 79990,
      shippingEstimateUsd: 3200,
      taxDutyPercent: 18,
      clearingFeeUsd: 1150,
      localDeliveryUsd: 750,
      otherFeesUsd: 450,
    },
  },
  sourcingConfig: {
    defaultOriginMarket: 'United States (Left-Hand Drive · NACS)',
    shippingDurationNote: 'Domestic hubs 2–8 days; international sea freight 18–38 days depending on port.',
    importDocsNote: 'Export title, Bill of Lading, Certificate of Origin / CoC, and customs invoice prepared per order.',
    customsSupportNote: 'Destination homologation, charging connector fitment, and local registration verified before deposit.',
  },
};

export const DEFAULT_FAQS: ContentFaq[] = [
  {
    id: 'faq-1',
    category: 'International Sourcing',
    question: 'Can I order a Tesla from another country and have it shipped to my destination?',
    answer:
      'Yes. Choose International Sourcing in section 04, select your origin market and destination country, and submit a WhatsApp enquiry. Our regional export team confirms availability, homologation eligibility, and exact shipping schedules before any payment is requested.',
  },
  {
    id: 'faq-2',
    category: 'Charging & Compatibility',
    question: 'How do charging connectors and connectivity differ across regions?',
    answer:
      'North America uses NACS, Europe/UK/Australia/Singapore use CCS2, and Mainland China uses GB/T. Before sourcing an out-of-region vehicle, our specialists verify charging adapter requirements, regional eSIM bands, and Supercharger compatibility.',
  },
  {
    id: 'faq-3',
    category: 'Pricing & Estimates',
    question: 'Are converted currencies and landed-cost numbers guaranteed final prices?',
    answer:
      'No. Converted currency figures and landed-cost estimator totals are indicative planning figures. Final binding prices, customs duties, and local clearing fees are confirmed in writing by your assigned sales desk.',
  },
  {
    id: 'faq-4',
    category: 'Model-Specific',
    question: 'Is Cybertruck eligible for international export outside North America?',
    answer:
      'Cybertruck homologation and road registration rules vary significantly by country. Submit an enquiry with your destination country and our team will confirm individual vehicle approval feasibility before allocation.',
  },
];

export const DEFAULT_GALLERY: DeliveryGalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Model S Plaid Handover',
    destination: 'Zurich, Switzerland',
    modelName: 'Model S Plaid',
    imageUrl: '/src/assets/images/hero_tesla_flagship_1797266069730.jpg',
    published: true,
  },
  {
    id: 'gal-2',
    title: 'Model Y Long Range Delivery',
    destination: 'Munich, Germany',
    modelName: 'Model Y',
    imageUrl: '/src/assets/images/tesla_model_y_1797266069774.jpg',
    published: true,
  },
  {
    id: 'gal-3',
    title: 'Model 3 Highland Arrival',
    destination: 'Vancouver, Canada',
    modelName: 'Model 3',
    imageUrl: '/src/assets/images/tesla_model_3_1797266069205.jpg',
    published: true,
  },
];

export function resolveRegionalWhatsApp(
  countryCode: CountryCode,
  globalConfig: GlobalConfig,
  baseSettings: WhatsAppSettings,
  overrideRegion?: RegionalDeskKey
): RegionalWhatsAppEntry {
  const country = getCountryByCode(countryCode);
  const targetKey: RegionalDeskKey = overrideRegion || country.region;

  const globalEntry = globalConfig.regionalWhatsApp?.global;
  const hasExplicitGlobalDigits =
    Boolean(globalEntry?.digits) && WHATSAPP_DIGITS_REGEX.test(globalEntry.digits);

  const centralDigits = hasExplicitGlobalDigits
    ? globalEntry.digits
    : baseSettings.whatsappDigits || DEFAULT_WHATSAPP_SETTINGS.whatsappDigits;

  const centralDisplayPhone = hasExplicitGlobalDigits
    ? globalEntry.displayPhone || `+${globalEntry.digits}`
    : baseSettings.displayPhone || DEFAULT_WHATSAPP_SETTINGS.displayPhone;

  const centralSupportPhone =
    (globalEntry?.supportPhone || '').trim() || centralDisplayPhone;

  const candidate = globalConfig.regionalWhatsApp?.[targetKey];
  const hasRegionalDigits =
    targetKey !== 'global' &&
    Boolean(candidate?.digits) &&
    WHATSAPP_DIGITS_REGEX.test(candidate.digits);

  if (hasRegionalDigits && candidate) {
    return {
      digits: candidate.digits,
      displayPhone: candidate.displayPhone || `+${candidate.digits}`,
      deskName: candidate.deskName || globalEntry?.deskName || baseSettings.conciergeLabel,
      supportPhone: (candidate.supportPhone || '').trim() || centralSupportPhone,
      guideNote: candidate.guideNote || globalEntry?.guideNote || '',
    };
  }

  return {
    digits: centralDigits,
    displayPhone: centralDisplayPhone,
    deskName:
      candidate?.deskName ||
      globalEntry?.deskName ||
      baseSettings.conciergeLabel ||
      DEFAULT_WHATSAPP_SETTINGS.conciergeLabel,
    supportPhone: (candidate?.supportPhone || '').trim() || centralSupportPhone,
    guideNote: candidate?.guideNote || globalEntry?.guideNote || '',
  };
}

export function subscribeToGlobalConfig(
  onUpdate: (config: GlobalConfig) => void
): () => void {
  const ref = doc(db, 'settings', 'globalConfig');
  return onSnapshot(
    ref,
    (snapshot) => {
      if (!snapshot.exists()) {
        onUpdate(DEFAULT_GLOBAL_CONFIG);
        return;
      }
      const data = snapshot.data();
      const rawUpdated = data.updatedAt as Timestamp | undefined;
      onUpdate({
        defaultCountry: (data.defaultCountry as CountryCode) || DEFAULT_GLOBAL_CONFIG.defaultCountry,
        defaultLanguage: (data.defaultLanguage as LanguageCode) || DEFAULT_GLOBAL_CONFIG.defaultLanguage,
        defaultCurrency: (data.defaultCurrency as CurrencyCode) || DEFAULT_GLOBAL_CONFIG.defaultCurrency,
        supportedCountries: Array.isArray(data.supportedCountries) && data.supportedCountries.length > 0
          ? (data.supportedCountries as CountryCode[])
          : DEFAULT_GLOBAL_CONFIG.supportedCountries,
        supportedLanguages: Array.isArray(data.supportedLanguages) && data.supportedLanguages.length > 0
          ? (data.supportedLanguages as LanguageCode[])
          : DEFAULT_GLOBAL_CONFIG.supportedLanguages,
        supportedCurrencies: Array.isArray(data.supportedCurrencies) && data.supportedCurrencies.length > 0
          ? (data.supportedCurrencies as CurrencyCode[])
          : DEFAULT_GLOBAL_CONFIG.supportedCurrencies,
        regionalWhatsApp: {
          ...DEFAULT_GLOBAL_CONFIG.regionalWhatsApp,
          ...(data.regionalWhatsApp || {}),
        },
        exchangeRates: {
          ...DEFAULT_GLOBAL_CONFIG.exchangeRates,
          ...(data.exchangeRates || {}),
        },
        marketPricing: {
          ...DEFAULT_GLOBAL_CONFIG.marketPricing,
          ...(data.marketPricing || {}),
        },
        sourcingConfig: {
          ...DEFAULT_GLOBAL_CONFIG.sourcingConfig,
          ...(data.sourcingConfig || {}),
        },
        updatedAt: rawUpdated ? rawUpdated.toDate() : null,
        updatedBy: typeof data.updatedBy === 'string' ? data.updatedBy : '',
      });
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/globalConfig');
    }
  );
}

export async function saveGlobalConfig(
  config: GlobalConfig,
  adminEmail: string
): Promise<void> {
  const sanitizedRegions: Record<RegionalDeskKey, RegionalWhatsAppEntry> = {
    global: sanitizeRegionEntry(config.regionalWhatsApp.global),
    northAmerica: sanitizeRegionEntry(config.regionalWhatsApp.northAmerica),
    europe: sanitizeRegionEntry(config.regionalWhatsApp.europe),
    asiaPacific: sanitizeRegionEntry(config.regionalWhatsApp.asiaPacific),
    other: sanitizeRegionEntry(config.regionalWhatsApp.other),
  };

  try {
    await setDoc(doc(db, 'settings', 'globalConfig'), {
      defaultCountry: config.defaultCountry,
      defaultLanguage: config.defaultLanguage,
      defaultCurrency: config.defaultCurrency,
      supportedCountries: config.supportedCountries.slice(0, 25),
      supportedLanguages: config.supportedLanguages.slice(0, 10),
      supportedCurrencies: config.supportedCurrencies.slice(0, 12),
      regionalWhatsApp: sanitizedRegions,
      exchangeRates: config.exchangeRates,
      marketPricing: config.marketPricing,
      sourcingConfig: {
        defaultOriginMarket: config.sourcingConfig.defaultOriginMarket.trim().slice(0, 120),
        shippingDurationNote: config.sourcingConfig.shippingDurationNote.trim().slice(0, 240),
        importDocsNote: config.sourcingConfig.importDocsNote.trim().slice(0, 240),
        customsSupportNote: config.sourcingConfig.customsSupportNote.trim().slice(0, 240),
      },
      updatedAt: serverTimestamp(),
      updatedBy: adminEmail,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/globalConfig');
  }
}

function sanitizeRegionEntry(entry: RegionalWhatsAppEntry): RegionalWhatsAppEntry {
  const cleanDisplay = (entry.displayPhone || '').trim().slice(0, 28);
  const rawDigits = sanitizePhoneDigits(cleanDisplay || entry.digits || '');

  if (cleanDisplay.length > 0 && !WHATSAPP_DIGITS_REGEX.test(rawDigits)) {
    throw new Error(
      `Invalid WhatsApp number for ${entry.deskName || 'regional desk'}. Leave blank to use the central number, or enter 7–16 digits with country code.`
    );
  }

  if (cleanDisplay.length > 0 && cleanDisplay.length < 7) {
    throw new Error(
      `Display phone for ${entry.deskName || 'regional desk'} must be at least 7 characters or left blank.`
    );
  }

  const cleanSupport = (entry.supportPhone || '').trim().slice(0, 28);
  if (cleanSupport.length > 0 && cleanSupport.length < 7) {
    throw new Error(
      `Customer support contact for ${entry.deskName || 'regional desk'} must be at least 7 characters or left blank.`
    );
  }

  return {
    digits: cleanDisplay.length > 0 ? rawDigits : '',
    displayPhone: cleanDisplay,
    deskName: (entry.deskName || 'Sales Desk').trim().slice(0, 64),
    supportPhone: cleanSupport,
    guideNote: (entry.guideNote || 'Direct regional concierge support.').trim().slice(0, 240),
  };
}

export function subscribeToAdminInventory(
  onUpdate: (items: AdminInventoryUnit[]) => void
): () => void {
  const q = query(collection(db, 'inventory'), limit(50));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: AdminInventoryUnit[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          stockCode: data.stockCode,
          modelId: data.modelId,
          modelName: data.modelName,
          category: data.category,
          trimName: data.trimName,
          paintName: data.paintName,
          interiorName: data.interiorName,
          year: Number(data.year),
          odometerMiles: Number(data.odometerMiles),
          rangeMiles: Number(data.rangeMiles),
          zeroToSixty: data.zeroToSixty,
          deliveryWindow: data.deliveryWindow,
          location: data.location,
          marketCountry: data.marketCountry as CountryCode,
          originCountry: data.originCountry,
          condition: data.condition,
          availability: data.availability,
          price: Number(data.price),
          monthlyEst: Number(data.monthlyEst),
          image: data.image,
          updatedAt: data.updatedAt ? (data.updatedAt as Timestamp).toDate() : null,
          updatedBy: data.updatedBy,
        };
      });
      onUpdate(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'inventory');
    }
  );
}

export async function saveAdminInventoryUnit(
  unit: Omit<AdminInventoryUnit, 'updatedAt' | 'updatedBy'>,
  adminEmail: string
): Promise<void> {
  const cleanId = unit.id.replace(/[^a-zA-Z0-9_-]/g, '') || `unit-${Date.now()}`;
  try {
    await setDoc(doc(db, 'inventory', cleanId), {
      stockCode: unit.stockCode.trim().slice(0, 32),
      modelId: unit.modelId,
      modelName: unit.modelName.trim().slice(0, 32),
      category: unit.category,
      trimName: unit.trimName.trim().slice(0, 64),
      paintName: unit.paintName.trim().slice(0, 64),
      interiorName: unit.interiorName.trim().slice(0, 64),
      year: Number(unit.year),
      odometerMiles: Number(unit.odometerMiles),
      rangeMiles: Number(unit.rangeMiles),
      zeroToSixty: unit.zeroToSixty.trim().slice(0, 16),
      deliveryWindow: unit.deliveryWindow.trim().slice(0, 48),
      location: unit.location.trim().slice(0, 64),
      marketCountry: unit.marketCountry,
      originCountry: unit.originCountry.trim().slice(0, 64),
      condition: unit.condition,
      availability: unit.availability.trim().slice(0, 48),
      price: Number(unit.price),
      monthlyEst: Number(unit.monthlyEst),
      image: unit.image.trim().slice(0, 512),
      updatedAt: serverTimestamp(),
      updatedBy: adminEmail,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `inventory/${cleanId}`);
  }
}

export async function deleteAdminInventoryUnit(unitId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'inventory', unitId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `inventory/${unitId}`);
  }
}

export function generateVerificationCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export interface CreateEnquiryInput {
  referenceId: string;
  pathway: 'local' | 'international' | 'configurator' | 'test-drive';
  modelId: ModelGuideKey;
  modelName: string;
  modelYear: number;
  trimName: string;
  paintName: string;
  interiorName: string;
  condition: string;
  originMarket: string;
  destinationCountry: string;
  region: RegionKey;
  currency: CurrencyCode;
  language: LanguageCode;
  customerName: string;
  customerContact: string;
  deliveryCity: string;
  notes: string;
}

export async function createCustomerEnquiry(
  input: CreateEnquiryInput
): Promise<{referenceId: string; verificationCode: string}> {
  const verificationCode = generateVerificationCode();
  const enquiryId = `enq-${Date.now()}-${Math.floor(100 + Math.random() * 899)}`;
  const trackingKey = `${input.referenceId.trim().toUpperCase()}_${verificationCode}`;
  const deliveryUpdate =
    'Enquiry logged. Regional specialist will confirm availability and quotation via WhatsApp.';

  const batch = writeBatch(db);
  batch.set(doc(db, 'enquiries', enquiryId), {
    referenceId: input.referenceId.trim().toUpperCase().slice(0, 32),
    verificationCode,
    pathway: input.pathway,
    modelId: input.modelId,
    modelName: input.modelName.slice(0, 32),
    modelYear: Number(input.modelYear),
    trimName: input.trimName.slice(0, 64),
    paintName: input.paintName.slice(0, 64),
    interiorName: input.interiorName.slice(0, 64),
    condition: input.condition.slice(0, 24),
    originMarket: input.originMarket.slice(0, 80),
    destinationCountry: input.destinationCountry.slice(0, 64),
    region: input.region,
    currency: input.currency,
    language: input.language,
    customerName: input.customerName.trim().slice(0, 80) || 'Showroom Buyer',
    customerContact: input.customerContact.trim().slice(0, 120) || 'WhatsApp Direct',
    deliveryCity: input.deliveryCity.trim().slice(0, 80) || 'Pending',
    notes: input.notes.trim().slice(0, 500),
    status: 'Enquiry received',
    deliveryUpdate,
    internalNotes: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(doc(db, 'orderTracking', trackingKey), {
    referenceId: input.referenceId.trim().toUpperCase().slice(0, 32),
    modelName: input.modelName.slice(0, 32),
    trimName: input.trimName.slice(0, 64),
    originMarket: input.originMarket.slice(0, 80),
    destinationCountry: input.destinationCountry.slice(0, 64),
    status: 'Enquiry received',
    deliveryUpdate,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return {referenceId: input.referenceId.trim().toUpperCase(), verificationCode};
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `enquiries/${enquiryId}`);
  }
}

export async function lookupOrderTracking(
  referenceId: string,
  verificationCode: string
): Promise<OrderTrackingRecord | null> {
  const cleanRef = referenceId.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
  const cleanPin = verificationCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (cleanRef.length < 6 || cleanPin.length < 6) {
    return null;
  }
  const trackingKey = `${cleanRef}_${cleanPin}`;

  try {
    const snap = await getDoc(doc(db, 'orderTracking', trackingKey));
    if (!snap.exists()) {
      return null;
    }
    const data = snap.data();
    return {
      referenceId: data.referenceId,
      modelName: data.modelName,
      trimName: data.trimName,
      originMarket: data.originMarket,
      destinationCountry: data.destinationCountry,
      status: data.status as OrderStatus,
      deliveryUpdate: data.deliveryUpdate,
      updatedAt: data.updatedAt ? (data.updatedAt as Timestamp).toDate() : null,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `orderTracking/${trackingKey}`);
  }
}

export function subscribeToEnquiries(
  onUpdate: (items: CustomerEnquiry[]) => void
): () => void {
  const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(100));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: CustomerEnquiry[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          referenceId: data.referenceId,
          verificationCode: data.verificationCode,
          pathway: data.pathway,
          modelId: data.modelId,
          modelName: data.modelName,
          modelYear: Number(data.modelYear),
          trimName: data.trimName,
          paintName: data.paintName,
          interiorName: data.interiorName,
          condition: data.condition,
          originMarket: data.originMarket,
          destinationCountry: data.destinationCountry,
          region: data.region,
          currency: data.currency,
          language: data.language,
          customerName: data.customerName,
          customerContact: data.customerContact,
          deliveryCity: data.deliveryCity,
          notes: data.notes,
          status: data.status as OrderStatus,
          deliveryUpdate: data.deliveryUpdate,
          internalNotes: data.internalNotes,
          createdAt: data.createdAt ? (data.createdAt as Timestamp).toDate() : null,
          updatedAt: data.updatedAt ? (data.updatedAt as Timestamp).toDate() : null,
        };
      });
      onUpdate(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'enquiries');
    }
  );
}

export async function updateEnquiryStatus(
  enquiry: CustomerEnquiry,
  nextStatus: OrderStatus,
  deliveryUpdate: string,
  internalNotes: string
): Promise<void> {
  const trackingKey = `${enquiry.referenceId}_${enquiry.verificationCode}`;
  const batch = writeBatch(db);

  batch.update(doc(db, 'enquiries', enquiry.id), {
    status: nextStatus,
    deliveryUpdate: deliveryUpdate.trim().slice(0, 240),
    internalNotes: internalNotes.trim().slice(0, 500),
    updatedAt: serverTimestamp(),
  });

  batch.set(
    doc(db, 'orderTracking', trackingKey),
    {
      referenceId: enquiry.referenceId,
      modelName: enquiry.modelName,
      trimName: enquiry.trimName,
      originMarket: enquiry.originMarket,
      destinationCountry: enquiry.destinationCountry,
      status: nextStatus,
      deliveryUpdate: deliveryUpdate.trim().slice(0, 240),
      updatedAt: serverTimestamp(),
    },
    {merge: true}
  );

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `enquiries/${enquiry.id}`);
  }
}

export function subscribeToTestimonials(
  isAdminMode: boolean,
  onUpdate: (items: CustomerTestimonial[]) => void
): () => void {
  const q = isAdminMode
    ? query(collection(db, 'testimonials'), orderBy('createdAt', 'desc'), limit(50))
    : query(
        collection(db, 'testimonials'),
        where('approved', '==', true),
        limit(20)
      );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: CustomerTestimonial[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          author: data.author,
          cityCountry: data.cityCountry,
          vehicleModel: data.vehicleModel,
          quote: data.quote,
          approved: Boolean(data.approved),
          createdAt: data.createdAt ? (data.createdAt as Timestamp).toDate() : null,
        };
      });
      onUpdate(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'testimonials');
    }
  );
}

export async function submitCustomerTestimonial(input: {
  author: string;
  cityCountry: string;
  vehicleModel: string;
  quote: string;
}): Promise<void> {
  const id = `rev-${Date.now()}-${Math.floor(100 + Math.random() * 899)}`;
  try {
    await setDoc(doc(db, 'testimonials', id), {
      author: input.author.trim().slice(0, 64),
      cityCountry: input.cityCountry.trim().slice(0, 64),
      vehicleModel: input.vehicleModel.trim().slice(0, 64),
      quote: input.quote.trim().slice(0, 400),
      approved: false,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `testimonials/${id}`);
  }
}

export async function moderateTestimonial(
  reviewId: string,
  approved: boolean
): Promise<void> {
  try {
    await setDoc(doc(db, 'testimonials', reviewId), {approved}, {merge: true});
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `testimonials/${reviewId}`);
  }
}

export async function deleteTestimonial(reviewId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'testimonials', reviewId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `testimonials/${reviewId}`);
  }
}

export function subscribeToFaqs(onUpdate: (items: ContentFaq[]) => void): () => void {
  const q = query(collection(db, 'contentFaqs'), limit(40));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ContentFaq[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          category: data.category,
          question: data.question,
          answer: data.answer,
          updatedAt: data.updatedAt ? (data.updatedAt as Timestamp).toDate() : null,
        };
      });
      onUpdate(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'contentFaqs');
    }
  );
}

export async function saveFaqItem(faq: Omit<ContentFaq, 'updatedAt'>): Promise<void> {
  const id = faq.id.replace(/[^a-zA-Z0-9_-]/g, '') || `faq-${Date.now()}`;
  try {
    await setDoc(doc(db, 'contentFaqs', id), {
      category: faq.category.trim().slice(0, 48),
      question: faq.question.trim().slice(0, 200),
      answer: faq.answer.trim().slice(0, 600),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `contentFaqs/${id}`);
  }
}

export async function deleteFaqItem(faqId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'contentFaqs', faqId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `contentFaqs/${faqId}`);
  }
}

export function subscribeToDeliveryGallery(
  isAdminMode: boolean,
  onUpdate: (items: DeliveryGalleryItem[]) => void
): () => void {
  const q = isAdminMode
    ? query(collection(db, 'deliveryGallery'), limit(30))
    : query(
        collection(db, 'deliveryGallery'),
        where('published', '==', true),
        limit(20)
      );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: DeliveryGalleryItem[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: data.title,
          destination: data.destination,
          modelName: data.modelName,
          imageUrl: data.imageUrl,
          published: Boolean(data.published),
          createdAt: data.createdAt ? (data.createdAt as Timestamp).toDate() : null,
        };
      });
      onUpdate(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, 'deliveryGallery');
    }
  );
}

export async function saveDeliveryGalleryItem(
  item: Omit<DeliveryGalleryItem, 'createdAt'>
): Promise<void> {
  const id = item.id.replace(/[^a-zA-Z0-9_-]/g, '') || `gal-${Date.now()}`;
  try {
    await setDoc(doc(db, 'deliveryGallery', id), {
      title: item.title.trim().slice(0, 80),
      destination: item.destination.trim().slice(0, 64),
      modelName: item.modelName.trim().slice(0, 48),
      imageUrl: item.imageUrl.trim().slice(0, 512),
      published: item.published,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `deliveryGallery/${id}`);
  }
}

export async function deleteDeliveryGalleryItem(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'deliveryGallery', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `deliveryGallery/${id}`);
  }
}

export async function recordWhatsAppClick(
  modelId: string,
  countryCode: CountryCode,
  source: string
): Promise<void> {
  const region = getCountryByCode(countryCode).region;
  const id = `clk-${Date.now()}-${Math.floor(100 + Math.random() * 899)}`;
  try {
    await setDoc(doc(db, 'whatsappClicks', id), {
      modelId: modelId.slice(0, 24),
      countryCode: countryCode.slice(0, 16),
      region,
      source: source.slice(0, 32),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking telemetry
  }
}

export async function fetchWhatsAppClicksForAdmin(): Promise<WhatsAppClickEvent[]> {
  try {
    const q = query(collection(db, 'whatsappClicks'), orderBy('createdAt', 'desc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        modelId: data.modelId,
        countryCode: data.countryCode,
        region: data.region as RegionKey,
        source: data.source,
        createdAt: data.createdAt ? (data.createdAt as Timestamp).toDate() : null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'whatsappClicks');
  }
}

// Local customer storage helpers
const PREFS_KEY = 'td_global_prefs_v1';
const SAVED_CONFIGS_KEY = 'td_saved_configs_v1';
const FAVOURITES_KEY = 'td_favourites_v1';

export interface CustomerPreferences {
  country: CountryCode;
  currency: CurrencyCode;
  language: LanguageCode;
}

export function loadCustomerPreferences(
  fallback: CustomerPreferences
): CustomerPreferences {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<CustomerPreferences>;
    return {
      country: parsed.country || fallback.country,
      currency: parsed.currency || fallback.currency,
      language: parsed.language || fallback.language,
    };
  } catch {
    return fallback;
  }
}

export function saveCustomerPreferences(prefs: CustomerPreferences): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSavedConfigs(): SavedConfiguration[] {
  try {
    const raw = localStorage.getItem(SAVED_CONFIGS_KEY);
    return raw ? (JSON.parse(raw) as SavedConfiguration[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomerConfig(config: SavedConfiguration): SavedConfiguration[] {
  const existing = loadSavedConfigs();
  const next = [config, ...existing.filter((c) => c.id !== config.id)].slice(0, 12);
  try {
    localStorage.setItem(SAVED_CONFIGS_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function removeCustomerConfig(id: string): SavedConfiguration[] {
  const next = loadSavedConfigs().filter((c) => c.id !== id);
  try {
    localStorage.setItem(SAVED_CONFIGS_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function loadFavouriteModels(): ModelGuideKey[] {
  try {
    const raw = localStorage.getItem(FAVOURITES_KEY);
    return raw ? (JSON.parse(raw) as ModelGuideKey[]) : [];
  } catch {
    return [];
  }
}

export function toggleFavouriteModel(modelId: ModelGuideKey): ModelGuideKey[] {
  const current = loadFavouriteModels();
  const next = current.includes(modelId)
    ? current.filter((id) => id !== modelId)
    : [...current, modelId];
  try {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}
