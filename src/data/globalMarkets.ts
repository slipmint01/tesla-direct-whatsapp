import {ModelGuideKey} from '../services/whatsappSettings';

export type RegionKey = 'northAmerica' | 'europe' | 'asiaPacific' | 'other';

export type CurrencyCode =
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'CHF'
  | 'JPY'
  | 'CNY'
  | 'SGD';

export type LanguageCode = 'en' | 'fr' | 'it' | 'de' | 'es' | 'zh' | 'ja';

export type CountryCode =
  | 'US'
  | 'CA'
  | 'GB'
  | 'FR'
  | 'IT'
  | 'DE'
  | 'ES'
  | 'NL'
  | 'CH'
  | 'BE'
  | 'SE'
  | 'NO'
  | 'DK'
  | 'CN'
  | 'JP'
  | 'KR'
  | 'SG'
  | 'AU'
  | 'OTHER';

export interface CountryConfig {
  code: CountryCode;
  name: string;
  region: RegionKey;
  defaultCurrency: CurrencyCode;
  defaultLanguage: LanguageCode;
  chargingStandard: string;
  connectivityNote: string;
  shippingDuration: string;
  importDutiesNote: string;
  customsDocsNote: string;
  registrationNote: string;
  warrantyNote: string;
  deliveryArrangement: string;
  isDirectMarket: boolean;
  defaultTaxDutyPercent: number;
  defaultShippingUsd: number;
  defaultClearingUsd: number;
  defaultLocalDeliveryUsd: number;
}

export const SUPPORTED_COUNTRIES: CountryConfig[] = [
  {
    code: 'US',
    name: 'United States',
    region: 'northAmerica',
    defaultCurrency: 'USD',
    defaultLanguage: 'en',
    chargingStandard: 'NACS (North American Charging Standard) · Up to 250 kW Supercharger',
    connectivityNote: 'North America LTE/5G telematics & full Supercharger billing compatibility',
    shippingDuration: '2–5 business days domestic carrier',
    importDutiesNote: 'State sales tax and title fees vary by registration state.',
    customsDocsNote: 'Domestic bill of sale, Manufacturer Certificate of Origin (MCO), odometer statement.',
    registrationNote: 'State DMV registration packet issued prior to carrier dispatch.',
    warrantyNote: '4-year / 50,000-mile Basic Vehicle & 8-year Battery/Drive Unit coverage.',
    deliveryArrangement: 'Direct enclosed driveway delivery or regional hub handover.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 7.5,
    defaultShippingUsd: 1390,
    defaultClearingUsd: 250,
    defaultLocalDeliveryUsd: 450,
  },
  {
    code: 'CA',
    name: 'Canada',
    region: 'northAmerica',
    defaultCurrency: 'CAD',
    defaultLanguage: 'en',
    chargingStandard: 'NACS · Full Canadian & US Supercharger corridor',
    connectivityNote: 'North America LTE & cold-weather route preconditioning enabled',
    shippingDuration: '4–8 business days cross-border or hub dispatch',
    importDutiesNote: 'Federal GST (5%) + provincial PST/HST; RIV compliance applies for US-sourced units.',
    customsDocsNote: 'Form 1 RIV import declaration, title clearance, US CBP export clearance (if sourced).',
    registrationNote: 'Provincial safety inspection & Transport Canada compliance label verification.',
    warrantyNote: '4-year / 80,000 km Basic & 8-year Battery coverage within North America.',
    deliveryArrangement: 'Bonded carrier to Toronto, Vancouver, Montreal, or doorstep.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 13,
    defaultShippingUsd: 1850,
    defaultClearingUsd: 650,
    defaultLocalDeliveryUsd: 550,
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    region: 'europe',
    defaultCurrency: 'GBP',
    defaultLanguage: 'en',
    chargingStandard: 'CCS2 (Type 2) · Right-hand drive UK/EU Supercharger access',
    connectivityNote: 'UK/EU eSIM telematics & UK Three-Pin/Type 2 home wallbox compatible',
    shippingDuration: '5–10 days EU/UK hub; 18–28 days international sourcing',
    importDutiesNote: '20% UK VAT and 10% import duty on non-UK/EU origin vehicles (subject to rules of origin).',
    customsDocsNote: 'NOVA notification, commercial invoice, export certificate, CoC / IVA certificate.',
    registrationNote: 'DVLA V55/5 first registration & UK IVA approval for imported configurations.',
    warrantyNote: '4-year / 50,000-mile UK coverage (confirm cross-region terms for imported units).',
    deliveryArrangement: 'Port clearing via Southampton/Tilbury with covered transporter delivery.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 20,
    defaultShippingUsd: 2600,
    defaultClearingUsd: 950,
    defaultLocalDeliveryUsd: 600,
  },
  {
    code: 'FR',
    name: 'France',
    region: 'europe',
    defaultCurrency: 'EUR',
    defaultLanguage: 'fr',
    chargingStandard: 'CCS2 (Type 2) · European Supercharger network',
    connectivityNote: 'EU eSIM connectivity & French-language navigation/voice control',
    shippingDuration: '4–9 days EU hub; 20–30 days overseas sourcing',
    importDutiesNote: '20% TVA (VAT) + 10% customs duty for non-EU sourced vehicles.',
    customsDocsNote: 'Quitus fiscal (846A), Certificate of Conformity (CoC), commercial invoice.',
    registrationNote: 'ANTS Carte Grise registration & Crit’Air Class 0 electric vignette.',
    warrantyNote: '4-year / 80,000 km EU Basic warranty (region-matched units).',
    deliveryArrangement: 'Enclosed EU road transport to Paris, Lyon, Marseille, or private address.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 20,
    defaultShippingUsd: 2400,
    defaultClearingUsd: 850,
    defaultLocalDeliveryUsd: 550,
  },
  {
    code: 'IT',
    name: 'Italy',
    region: 'europe',
    defaultCurrency: 'EUR',
    defaultLanguage: 'it',
    chargingStandard: 'CCS2 (Type 2) · European Supercharger network',
    connectivityNote: 'EU telematics SIM & Italian navigation voice guidance',
    shippingDuration: '5–10 days EU hub; 22–32 days overseas sourcing',
    importDutiesNote: '22% IVA + applicable customs duty on extra-EU vehicle imports.',
    customsDocsNote: 'EU Certificate of Conformity (CoC), F24 IVA clearance, foreign title translation.',
    registrationNote: 'Motorizzazione Civile & PRA registration prior to road handover.',
    warrantyNote: '4-year / 80,000 km EU warranty for EU-spec vehicles.',
    deliveryArrangement: 'Direct carrier delivery to Milan, Rome, Turin, or regional partner hub.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 22,
    defaultShippingUsd: 2500,
    defaultClearingUsd: 900,
    defaultLocalDeliveryUsd: 600,
  },
  {
    code: 'DE',
    name: 'Germany',
    region: 'europe',
    defaultCurrency: 'EUR',
    defaultLanguage: 'de',
    chargingStandard: 'CCS2 (Type 2) · High-density Autobahn Superchargers',
    connectivityNote: 'EU eSIM telematics & German-language autopilot/navigation suite',
    shippingDuration: '3–7 days EU hub; 18–28 days overseas sourcing',
    importDutiesNote: '19% Einfuhrumsatzsteuer (VAT) + 10% EU import duty for non-EU origin.',
    customsDocsNote: 'EU CoC or §21 StVZO Einzelabnahme (for non-EU specs), Unbedenklichkeitsbescheinigung.',
    registrationNote: 'Zulassungsbescheinigung Teil I & II + green E-plate eligibility.',
    warrantyNote: '4-year / 80,000 km EU Basic & 8-year Battery/Drive Unit warranty.',
    deliveryArrangement: 'Doorstep transport across Berlin, Munich, Frankfurt, Hamburg.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 19,
    defaultShippingUsd: 2200,
    defaultClearingUsd: 800,
    defaultLocalDeliveryUsd: 500,
  },
  {
    code: 'ES',
    name: 'Spain',
    region: 'europe',
    defaultCurrency: 'EUR',
    defaultLanguage: 'es',
    chargingStandard: 'CCS2 (Type 2) · Iberian & EU Supercharger access',
    connectivityNote: 'EU eSIM connectivity & Spanish voice/route planning',
    shippingDuration: '5–10 days EU hub; 21–30 days overseas sourcing',
    importDutiesNote: '21% IVA + customs duty for non-EU vehicles; 0% registration tax for zero-emission EVs.',
    customsDocsNote: 'DUA customs clearance, EU CoC or homologación individual, ITV inspection.',
    registrationNote: 'DGT Matriculación & CERO emissions label.',
    warrantyNote: '4-year / 80,000 km EU Basic coverage.',
    deliveryArrangement: 'Covered transporter to Madrid, Barcelona, Valencia, Marbella.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 21,
    defaultShippingUsd: 2500,
    defaultClearingUsd: 880,
    defaultLocalDeliveryUsd: 550,
  },
  {
    code: 'NL',
    name: 'Netherlands',
    region: 'europe',
    defaultCurrency: 'EUR',
    defaultLanguage: 'en',
    chargingStandard: 'CCS2 (Type 2) · Rotterdam/Amsterdam Supercharger hubs',
    connectivityNote: 'EU telematics SIM & full Dutch/EU charging network integration',
    shippingDuration: '3–6 days EU hub; 16–25 days port arrival at Rotterdam',
    importDutiesNote: '21% BTW + 10% duty (extra-EU); BPM exemption rules verified at quote.',
    customsDocsNote: 'RDW inspection dossier, EU CoC, customs import declaration.',
    registrationNote: 'RDW kenteken registration & Dutch license plate issuance.',
    warrantyNote: '4-year / 80,000 km EU Basic warranty.',
    deliveryArrangement: 'Direct handover from Rotterdam hub or home carrier delivery.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 21,
    defaultShippingUsd: 2100,
    defaultClearingUsd: 780,
    defaultLocalDeliveryUsd: 450,
  },
  {
    code: 'CH',
    name: 'Switzerland',
    region: 'europe',
    defaultCurrency: 'CHF',
    defaultLanguage: 'de',
    chargingStandard: 'CCS2 (Type 2) · Swiss Alpine Supercharger network',
    connectivityNote: 'Swiss/EU roaming telematics & multi-language cabin UI',
    shippingDuration: '4–8 days EU/Swiss hub; 20–30 days overseas sourcing',
    importDutiesNote: '8.1% Swiss VAT + 4% automobile tax (Automobilsteuer) on EV imports.',
    customsDocsNote: 'Form 13.20A customs report, CoC, EUR.1 movement certificate where applicable.',
    registrationNote: 'Cantonal Strassenverkehrsamt MFK inspection & registration.',
    warrantyNote: '4-year / 80,000 km European warranty (region-verified).',
    deliveryArrangement: 'Customs-cleared delivery to Zurich, Geneva, Basel, or Lugano.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 12.1,
    defaultShippingUsd: 2450,
    defaultClearingUsd: 950,
    defaultLocalDeliveryUsd: 600,
  },
  {
    code: 'BE',
    name: 'Belgium',
    region: 'europe',
    defaultCurrency: 'EUR',
    defaultLanguage: 'fr',
    chargingStandard: 'CCS2 (Type 2) · Zeebrugge & EU Superchargers',
    connectivityNote: 'EU eSIM telematics & French/Dutch/German cabin language support',
    shippingDuration: '3–7 days EU hub; 16–25 days Zeebrugge port arrival',
    importDutiesNote: '21% TVA/BTW + 10% duty for non-EU origin vehicles.',
    customsDocsNote: 'E705 customs vignette, CoC, commercial invoice.',
    registrationNote: 'DIV registration & technical control inspection.',
    warrantyNote: '4-year / 80,000 km EU warranty.',
    deliveryArrangement: 'Direct transport to Brussels, Antwerp, Ghent, or private address.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 21,
    defaultShippingUsd: 2100,
    defaultClearingUsd: 780,
    defaultLocalDeliveryUsd: 450,
  },
  {
    code: 'SE',
    name: 'Sweden',
    region: 'europe',
    defaultCurrency: 'EUR',
    defaultLanguage: 'en',
    chargingStandard: 'CCS2 (Type 2) · Nordic Supercharger corridor',
    connectivityNote: 'EU/Nordic cold-weather telematics & preheating scheduling',
    shippingDuration: '5–9 days EU hub; 22–32 days overseas sourcing',
    importDutiesNote: '25% Moms (VAT) + 10% customs duty for non-EU imports.',
    customsDocsNote: 'Transportstyrelsen Ursprungskontroll, CoC, customs clearance.',
    registrationNote: 'Registreringsbesiktning & Swedish plate issuance.',
    warrantyNote: '4-year / 80,000 km European Basic warranty.',
    deliveryArrangement: 'Enclosed transport to Stockholm, Gothenburg, or Malmö.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 25,
    defaultShippingUsd: 2650,
    defaultClearingUsd: 880,
    defaultLocalDeliveryUsd: 620,
  },
  {
    code: 'NO',
    name: 'Norway',
    region: 'europe',
    defaultCurrency: 'EUR',
    defaultLanguage: 'en',
    chargingStandard: 'CCS2 (Type 2) · Comprehensive Norwegian Supercharger network',
    connectivityNote: 'Nordic eSIM connectivity & cold-climate battery conditioning',
    shippingDuration: '5–9 days Nordic hub; 22–32 days overseas sourcing',
    importDutiesNote: '25% MVA on portion exceeding NOK 500,000 + weight tax (verified per VIN).',
    customsDocsNote: 'Tollvesenet import declaration, CoC, single-vehicle approval if non-EU spec.',
    registrationNote: 'Statens vegvesen inspection & Norwegian EV registration.',
    warrantyNote: '5-year / 100,000 km Norwegian market coverage (region-matched units).',
    deliveryArrangement: 'Enclosed transport to Oslo, Bergen, Trondheim, or Stavanger.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 18,
    defaultShippingUsd: 2700,
    defaultClearingUsd: 920,
    defaultLocalDeliveryUsd: 650,
  },
  {
    code: 'DK',
    name: 'Denmark',
    region: 'europe',
    defaultCurrency: 'EUR',
    defaultLanguage: 'en',
    chargingStandard: 'CCS2 (Type 2) · Danish & Nordic Superchargers',
    connectivityNote: 'EU telematics & winter efficiency routing',
    shippingDuration: '4–8 days EU hub; 20–30 days overseas sourcing',
    importDutiesNote: '25% Moms + EV registration tax calculation confirmed at formal quote.',
    customsDocsNote: 'SKAT Motorregister valuation, CoC, customs clearance.',
    registrationNote: 'Toldsyn inspection & Danish registration certificate.',
    warrantyNote: '4-year / 80,000 km EU Basic coverage.',
    deliveryArrangement: 'Enclosed delivery to Copenhagen, Aarhus, or Odense.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 25,
    defaultShippingUsd: 2500,
    defaultClearingUsd: 860,
    defaultLocalDeliveryUsd: 550,
  },
  {
    code: 'CN',
    name: 'China',
    region: 'asiaPacific',
    defaultCurrency: 'CNY',
    defaultLanguage: 'zh',
    chargingStandard: 'GB/T DC & AC · Mainland China Supercharger network',
    connectivityNote: 'China mainland telematics & localized Baidu/Tencent mapping suite',
    shippingDuration: '3–7 days Shanghai/regional hub delivery',
    importDutiesNote: 'Domestic purchase tax exemption rules & import tariffs (if imported) verified per city.',
    customsDocsNote: 'Vehicle qualification certificate, CCC certification, commercial invoice.',
    registrationNote: 'Local NEV green plate quota & municipal registration support.',
    warrantyNote: '4-year / 80,000 km China warranty for GB/T market vehicles.',
    deliveryArrangement: 'Hub handover in Shanghai, Beijing, Shenzhen, or enclosed transport.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 10,
    defaultShippingUsd: 1200,
    defaultClearingUsd: 500,
    defaultLocalDeliveryUsd: 400,
  },
  {
    code: 'JP',
    name: 'Japan',
    region: 'asiaPacific',
    defaultCurrency: 'JPY',
    defaultLanguage: 'ja',
    chargingStandard: 'CHAdeMO / Tesla Japan connector (RHD) · Japanese Supercharger network',
    connectivityNote: 'Japan LTE telematics & Japanese navigation/VICS support',
    shippingDuration: '5–10 days Yokohama/Tokyo hub; 20–30 days overseas sourcing',
    importDutiesNote: '10% Consumption Tax + vehicle weight & acquisition fees (0% passenger EV import tariff).',
    customsDocsNote: 'Customs import permit, PHP/safety emission clearance, Shaken dossier.',
    registrationNote: 'MLIT Shaken inspection & Garage Certificate (Shako Shomeisho).',
    warrantyNote: '4-year / 80,000 km Japan Basic warranty.',
    deliveryArrangement: 'Port clearing via Yokohama/Osaka with covered carrier to Tokyo or Kansai.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 10,
    defaultShippingUsd: 2600,
    defaultClearingUsd: 950,
    defaultLocalDeliveryUsd: 550,
  },
  {
    code: 'KR',
    name: 'South Korea',
    region: 'asiaPacific',
    defaultCurrency: 'USD',
    defaultLanguage: 'en',
    chargingStandard: 'NACS / CCS1 adapter · Korean Supercharger network',
    connectivityNote: 'Korea telematics & localized mapping compatibility',
    shippingDuration: '5–10 days Incheon/Busan hub; 18–28 days overseas sourcing',
    importDutiesNote: '10% VAT + 8% import tariff (FTA exemptions where origin qualifies) + individual consumption tax.',
    customsDocsNote: 'KCS import declaration, KMVSS safety certification, origin certificate.',
    registrationNote: 'Local gu-office EV registration & subsidy/inspection check.',
    warrantyNote: '4-year / 80,000 km Korea Basic warranty.',
    deliveryArrangement: 'Port clearing at Incheon/Pyeongtaek with transporter to Seoul/Busan.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 18,
    defaultShippingUsd: 2400,
    defaultClearingUsd: 900,
    defaultLocalDeliveryUsd: 500,
  },
  {
    code: 'SG',
    name: 'Singapore',
    region: 'asiaPacific',
    defaultCurrency: 'SGD',
    defaultLanguage: 'en',
    chargingStandard: 'CCS2 (Type 2) · Right-hand drive Singapore Superchargers',
    connectivityNote: 'Singapore LTE telematics & ERP/LTA compliance support',
    shippingDuration: '6–12 days regional hub; 22–32 days RHD sourcing',
    importDutiesNote: '20% Excise Duty + 9% GST + ARF + COE (Category B) required for registration.',
    customsDocsNote: 'LTA VITAS approval, Singapore Customs In-Payment permit, RHD compliance.',
    registrationNote: 'LTA COE bidding & vehicle registration prior to road release.',
    warrantyNote: '4-year / 80,000 km Singapore Basic warranty (RHD market spec).',
    deliveryArrangement: 'Bonded port clearing & enclosed handover in Singapore.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 29,
    defaultShippingUsd: 2800,
    defaultClearingUsd: 1200,
    defaultLocalDeliveryUsd: 450,
  },
  {
    code: 'AU',
    name: 'Australia',
    region: 'asiaPacific',
    defaultCurrency: 'AUD',
    defaultLanguage: 'en',
    chargingStandard: 'CCS2 (Type 2) · Right-hand drive Australian Superchargers',
    connectivityNote: 'Australian LTE telematics & RHD navigation suite',
    shippingDuration: '6–12 days Sydney/Melbourne hub; 22–35 days overseas sourcing',
    importDutiesNote: '10% GST + 5% customs duty (if non-FTA origin) + Luxury Car Tax (LCT above EV threshold).',
    customsDocsNote: 'ROVER / VTA import approval, biosecurity clearance, commercial invoice.',
    registrationNote: 'State roadworthy & rego (NSW/VIC/QLD/WA) before delivery.',
    warrantyNote: '4-year / 80,000 km Australian Basic warranty (RHD spec).',
    deliveryArrangement: 'Port clearance in Port Kembla, Melbourne, or Brisbane with home carrier.',
    isDirectMarket: true,
    defaultTaxDutyPercent: 15,
    defaultShippingUsd: 2900,
    defaultClearingUsd: 1100,
    defaultLocalDeliveryUsd: 650,
  },
  {
    code: 'OTHER',
    name: 'Other International Destination',
    region: 'other',
    defaultCurrency: 'USD',
    defaultLanguage: 'en',
    chargingStandard: 'Market-verified (NACS, CCS2, or GB/T confirmed prior to sourcing)',
    connectivityNote: 'Regional cellular band & Supercharger compatibility checked before allocation',
    shippingDuration: '18–42 days via Ro-Ro vessel or containerized sea freight (air charter on request)',
    importDutiesNote: 'Destination import duties, VAT/GST, and excise taxes depend on local customs tariffs.',
    customsDocsNote: 'Export title, Bill of Lading, Certificate of Origin, commercial invoice, pre-shipment inspection.',
    registrationNote: 'Local customs broker & homologation requirements verified before shipment.',
    warrantyNote: 'Warranty applicability depends on destination region and Tesla regional policy.',
    deliveryArrangement: 'FOB origin port, CIF destination port, or bonded door-to-door logistics.',
    isDirectMarket: false,
    defaultTaxDutyPercent: 20,
    defaultShippingUsd: 3500,
    defaultClearingUsd: 1250,
    defaultLocalDeliveryUsd: 750,
  },
];

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  rateFromUsd: number;
  decimals: number;
}

export const SUPPORTED_CURRENCIES: CurrencyConfig[] = [
  {code: 'USD', symbol: '$', name: 'US Dollar', rateFromUsd: 1, decimals: 0},
  {code: 'EUR', symbol: '€', name: 'Euro', rateFromUsd: 0.92, decimals: 0},
  {code: 'GBP', symbol: '£', name: 'British Pound', rateFromUsd: 0.79, decimals: 0},
  {code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', rateFromUsd: 1.38, decimals: 0},
  {code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rateFromUsd: 1.53, decimals: 0},
  {code: 'CHF', symbol: 'CHF ', name: 'Swiss Franc', rateFromUsd: 0.88, decimals: 0},
  {code: 'JPY', symbol: '¥', name: 'Japanese Yen', rateFromUsd: 154, decimals: 0},
  {code: 'CNY', symbol: '¥', name: 'Chinese Yuan', rateFromUsd: 7.24, decimals: 0},
  {code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', rateFromUsd: 1.34, decimals: 0},
];

export const SUPPORTED_LANGUAGES: {code: LanguageCode; label: string; nativeName: string}[] = [
  {code: 'en', label: 'English', nativeName: 'English'},
  {code: 'fr', label: 'French', nativeName: 'Français'},
  {code: 'it', label: 'Italian', nativeName: 'Italiano'},
  {code: 'de', label: 'German', nativeName: 'Deutsch'},
  {code: 'es', label: 'Spanish', nativeName: 'Español'},
  {code: 'zh', label: 'Chinese', nativeName: '中文'},
  {code: 'ja', label: 'Japanese', nativeName: '日本語'},
];

export const ORIGIN_MARKETS = [
  'United States (Left-Hand Drive · NACS)',
  'European Union / Germany (Left-Hand Drive · CCS2)',
  'United Kingdom (Right-Hand Drive · CCS2)',
  'China / Shanghai (Left-Hand Drive · GB/T)',
  'Canada (Left-Hand Drive · NACS)',
  'Australia / Asia-Pacific (Right-Hand Drive · CCS2)',
];

export interface ComparisonSpec {
  modelId: ModelGuideKey;
  modelName: string;
  modelYears: number[];
  seating: string;
  cargoCapacity: string;
  dimensionsMm: string;
  curbWeightKg: string;
  chargingPeakKw: string;
  chargingNote: string;
  connectorNote: string;
}

export const MODEL_COMPARISON_SPECS: ComparisonSpec[] = [
  {
    modelId: 'model-3',
    modelName: 'Model 3',
    modelYears: [2026, 2025, 2024],
    seating: '5 Adults',
    cargoCapacity: '682 L (24.1 cu ft)',
    dimensionsMm: '4,720 × 1,850 × 1,441 mm',
    curbWeightKg: '1,765 – 1,851 kg',
    chargingPeakKw: 'Up to 250 kW DC',
    chargingNote: 'Adds up to 175 mi (282 km) in 15 min',
    connectorNote: 'NACS (North America) · CCS2 (Europe/APAC) · GB/T (China)',
  },
  {
    modelId: 'model-y',
    modelName: 'Model Y',
    modelYears: [2026, 2025, 2024],
    seating: '5 Adults (7-Seat opt.)',
    cargoCapacity: '2,158 L (76.2 cu ft)',
    dimensionsMm: '4,751 × 1,921 × 1,624 mm',
    curbWeightKg: '1,909 – 1,995 kg',
    chargingPeakKw: 'Up to 250 kW DC',
    chargingNote: 'Adds up to 160 mi (257 km) in 15 min',
    connectorNote: 'NACS (North America) · CCS2 (Europe/APAC) · GB/T (China)',
  },
  {
    modelId: 'model-s',
    modelName: 'Model S',
    modelYears: [2026, 2025, 2024],
    seating: '5 Adults',
    cargoCapacity: '793 L (28.0 cu ft)',
    dimensionsMm: '5,021 × 1,987 × 1,431 mm',
    curbWeightKg: '2,069 – 2,162 kg',
    chargingPeakKw: 'Up to 250 kW DC',
    chargingNote: 'Adds up to 200 mi (322 km) in 15 min',
    connectorNote: 'NACS (North America) · CCS2 (Europe) · LHD Primary',
  },
  {
    modelId: 'model-x',
    modelName: 'Model X',
    modelYears: [2026, 2025, 2024],
    seating: '5, 6, or 7 Adults',
    cargoCapacity: '2,614 L (92.3 cu ft)',
    dimensionsMm: '5,057 × 1,999 × 1,680 mm',
    curbWeightKg: '2,352 – 2,445 kg',
    chargingPeakKw: 'Up to 250 kW DC',
    chargingNote: 'Adds up to 175 mi (282 km) in 15 min',
    connectorNote: 'NACS (North America) · CCS2 (Europe) · Falcon Wing Doors',
  },
  {
    modelId: 'cybertruck',
    modelName: 'Cybertruck',
    modelYears: [2026, 2025],
    seating: '5 Adults',
    cargoCapacity: '3,423 L (120.9 cu ft total)',
    dimensionsMm: '5,683 × 2,201 × 1,791 mm',
    curbWeightKg: '2,995 – 3,104 kg',
    chargingPeakKw: 'Up to 325 kW DC (V4)',
    chargingNote: 'Adds up to 136 mi (219 km) in 15 min · 800V architecture',
    connectorNote: 'NACS native · Export compliance verified per destination',
  },
];

export const ORDER_STATUS_PIPELINE = [
  'Enquiry received',
  'Availability confirmation',
  'Quotation prepared',
  'Awaiting customer approval',
  'Payment pending',
  'Payment confirmed',
  'Vehicle preparation',
  'Shipping in progress',
  'Customs processing',
  'Ready for delivery',
  'Delivered',
  'Completed',
] as const;

export type OrderStatus = (typeof ORDER_STATUS_PIPELINE)[number];

export function getCountryByCode(code: string): CountryConfig {
  return SUPPORTED_COUNTRIES.find((c) => c.code === code) ?? SUPPORTED_COUNTRIES[0];
}

export function getRegionLabel(region: RegionKey): string {
  switch (region) {
    case 'northAmerica':
      return 'North America';
    case 'europe':
      return 'Europe';
    case 'asiaPacific':
      return 'Asia-Pacific';
    default:
      return 'Other Regions';
  }
}

export function formatConvertedPrice(
  usdAmount: number,
  currencyCode: CurrencyCode,
  ratesMap?: Partial<Record<CurrencyCode, number>>
): string {
  const currency =
    SUPPORTED_CURRENCIES.find((c) => c.code === currencyCode) ?? SUPPORTED_CURRENCIES[0];
  const rate = ratesMap?.[currencyCode] ?? currency.rateFromUsd;
  const converted = Math.round(usdAmount * rate);

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.code,
      maximumFractionDigits: currency.decimals,
    }).format(converted);
  } catch {
    return `${currency.symbol}${converted.toLocaleString('en-US')}`;
  }
}
