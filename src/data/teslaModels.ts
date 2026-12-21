import {
  DEFAULT_WHATSAPP_SETTINGS,
  ModelGuideKey,
  WhatsAppSettings,
} from '../services/whatsappSettings';

export type VehicleCategory = 'Sedan' | 'SUV' | 'Truck';

export interface TeslaTrim {
  id: string;
  name: string;
  drivetrain: string;
  rangeMiles: number;
  zeroToSixty: string;
  topSpeedMph: number;
  cashPrice: number;
  monthlyEst: number;
}

export interface PaintOption {
  id: string;
  name: string;
  hex: string;
  priceDelta: number;
}

export interface InteriorOption {
  id: string;
  name: string;
  priceDelta: number;
}

export interface TeslaModel {
  id: ModelGuideKey;
  name: string;
  category: VehicleCategory;
  tagline: string;
  image: string;
  trims: TeslaTrim[];
  paints: PaintOption[];
  interiors: InteriorOption[];
}

export interface InventoryUnit {
  id: string;
  stockCode: string;
  modelId: ModelGuideKey;
  modelName: string;
  category: VehicleCategory;
  trimName: string;
  paintName: string;
  interiorName: string;
  year: number;
  odometerMiles: number;
  rangeMiles: number;
  zeroToSixty: string;
  deliveryWindow: string;
  location: string;
  price: number;
  monthlyEst: number;
  image: string;
  availability: string;
}

export interface OrderDraft {
  referenceId: string;
  source: 'configurator' | 'inventory' | 'test-drive';
  modelId: ModelGuideKey;
  modelName: string;
  trimName: string;
  paintName: string;
  interiorName: string;
  paymentMode: 'Cash' | 'Finance (72 mo)';
  totalPrice: number;
  monthlyEst: number;
  buyerName: string;
  deliveryCity: string;
  tradeInNote?: string;
  stockCode?: string;
  scheduledSlot?: string;
}

export const HERO_SHOWROOM_IMAGE = '/src/assets/images/hero_tesla_flagship_1797266069730.jpg';

const COMMON_PAINTS: PaintOption[] = [
  {id: 'stealth-grey', name: 'Stealth Grey', hex: '#4B5159', priceDelta: 0},
  {id: 'pearl-white', name: 'Pearl White Multi-Coat', hex: '#F2F3F5', priceDelta: 1000},
  {id: 'deep-blue', name: 'Deep Blue Metallic', hex: '#1E3A5F', priceDelta: 1000},
  {id: 'solid-black', name: 'Solid Black', hex: '#16181C', priceDelta: 1500},
  {id: 'ultra-red', name: 'Ultra Red', hex: '#B91C1C', priceDelta: 2000},
];

const COMMON_INTERIORS: InteriorOption[] = [
  {id: 'all-black', name: 'All Black', priceDelta: 0},
  {id: 'black-white', name: 'Black & White', priceDelta: 1000},
];

export const TESLA_MODELS: TeslaModel[] = [
  {
    id: 'model-3',
    name: 'Model 3',
    category: 'Sedan',
    tagline: 'Aerodynamic sport sedan engineered for quiet cabin refinement and daily range.',
    image: '/src/assets/images/tesla_model_3_1797266069205.jpg',
    trims: [
      {
        id: 'm3-lr-rwd',
        name: 'Long Range RWD',
        drivetrain: 'Rear-Wheel Drive',
        rangeMiles: 363,
        zeroToSixty: '4.9 s',
        topSpeedMph: 125,
        cashPrice: 42490,
        monthlyEst: 549,
      },
      {
        id: 'm3-lr-awd',
        name: 'Long Range AWD',
        drivetrain: 'Dual Motor AWD',
        rangeMiles: 341,
        zeroToSixty: '4.2 s',
        topSpeedMph: 125,
        cashPrice: 47490,
        monthlyEst: 618,
      },
      {
        id: 'm3-perf',
        name: 'Performance AWD',
        drivetrain: 'Track-Tuned Dual Motor',
        rangeMiles: 303,
        zeroToSixty: '2.9 s',
        topSpeedMph: 163,
        cashPrice: 54990,
        monthlyEst: 725,
      },
    ],
    paints: COMMON_PAINTS,
    interiors: COMMON_INTERIORS,
  },
  {
    id: 'model-y',
    name: 'Model Y',
    category: 'SUV',
    tagline: 'Midsize electric SUV with 76 cu ft cargo capacity and five-star safety rating.',
    image: '/src/assets/images/tesla_model_y_1797266069774.jpg',
    trims: [
      {
        id: 'my-lr-rwd',
        name: 'Long Range RWD',
        drivetrain: 'Rear-Wheel Drive',
        rangeMiles: 337,
        zeroToSixty: '6.5 s',
        topSpeedMph: 135,
        cashPrice: 44990,
        monthlyEst: 584,
      },
      {
        id: 'my-lr-awd',
        name: 'Long Range AWD',
        drivetrain: 'Dual Motor AWD',
        rangeMiles: 311,
        zeroToSixty: '4.8 s',
        topSpeedMph: 135,
        cashPrice: 47990,
        monthlyEst: 629,
      },
      {
        id: 'my-perf',
        name: 'Performance AWD',
        drivetrain: 'Dual Motor AWD',
        rangeMiles: 277,
        zeroToSixty: '3.5 s',
        topSpeedMph: 155,
        cashPrice: 51490,
        monthlyEst: 679,
      },
    ],
    paints: COMMON_PAINTS,
    interiors: COMMON_INTERIORS,
  },
  {
    id: 'model-s',
    name: 'Model S',
    category: 'Sedan',
    tagline: 'Flagship grand touring liftback with tri-motor acceleration and 402-mile capability.',
    image: HERO_SHOWROOM_IMAGE,
    trims: [
      {
        id: 'ms-awd',
        name: 'All-Wheel Drive',
        drivetrain: 'Dual Motor AWD',
        rangeMiles: 402,
        zeroToSixty: '3.1 s',
        topSpeedMph: 130,
        cashPrice: 79990,
        monthlyEst: 1069,
      },
      {
        id: 'ms-plaid',
        name: 'Plaid',
        drivetrain: 'Tri-Motor 1,020 hp',
        rangeMiles: 359,
        zeroToSixty: '1.99 s',
        topSpeedMph: 200,
        cashPrice: 94990,
        monthlyEst: 1279,
      },
    ],
    paints: COMMON_PAINTS,
    interiors: [
      {id: 'all-black', name: 'All Black Carbon', priceDelta: 0},
      {id: 'black-white', name: 'Black & White', priceDelta: 2000},
      {id: 'cream', name: 'Cream Walnut', priceDelta: 2000},
    ],
  },
  {
    id: 'model-x',
    name: 'Model X',
    category: 'SUV',
    tagline: 'Three-row flagship electric SUV featuring Falcon Wing rear doors and 5,000 lb towing.',
    image: '/src/assets/images/tesla_model_x_1797266069410.jpg',
    trims: [
      {
        id: 'mx-awd',
        name: 'All-Wheel Drive',
        drivetrain: 'Dual Motor AWD',
        rangeMiles: 329,
        zeroToSixty: '3.8 s',
        topSpeedMph: 149,
        cashPrice: 79990,
        monthlyEst: 1069,
      },
      {
        id: 'mx-plaid',
        name: 'Plaid',
        drivetrain: 'Tri-Motor 1,020 hp',
        rangeMiles: 314,
        zeroToSixty: '2.5 s',
        topSpeedMph: 163,
        cashPrice: 94990,
        monthlyEst: 1279,
      },
    ],
    paints: COMMON_PAINTS,
    interiors: [
      {id: 'all-black', name: 'All Black (5-Seat)', priceDelta: 0},
      {id: 'black-white', name: 'Black & White (6-Seat)', priceDelta: 6500},
    ],
  },
  {
    id: 'cybertruck',
    name: 'Cybertruck',
    category: 'Truck',
    tagline: 'Cold-rolled stainless steel exoskeleton with steer-by-wire and 11,000 lb towing.',
    image: '/src/assets/images/tesla_cybertruck_1797266071591.jpg',
    trims: [
      {
        id: 'ct-awd',
        name: 'All-Wheel Drive',
        drivetrain: 'Dual Motor 600 hp',
        rangeMiles: 325,
        zeroToSixty: '4.1 s',
        topSpeedMph: 112,
        cashPrice: 79990,
        monthlyEst: 1069,
      },
      {
        id: 'ct-beast',
        name: 'Cyberbeast',
        drivetrain: 'Tri-Motor 845 hp',
        rangeMiles: 320,
        zeroToSixty: '2.6 s',
        topSpeedMph: 130,
        cashPrice: 99990,
        monthlyEst: 1349,
      },
    ],
    paints: [
      {id: 'stainless', name: 'Brushed Stainless Steel', hex: '#A3A8AE', priceDelta: 0},
      {id: 'satin-stealth', name: 'Satin Stealth Wrap', hex: '#2B2E33', priceDelta: 6000},
      {id: 'satin-white', name: 'Satin Ceramic White', hex: '#E5E7EB', priceDelta: 6000},
    ],
    interiors: [
      {id: 'tactical-grey', name: 'Tactical Grey', priceDelta: 0},
      {id: 'white-accent', name: 'White Decor Accent', priceDelta: 2000},
    ],
  },
];

export const READY_INVENTORY: InventoryUnit[] = [
  {
    id: 'inv-my-01',
    stockCode: 'TD-MY-4091',
    modelId: 'model-y',
    modelName: 'Model Y',
    category: 'SUV',
    trimName: 'Long Range AWD',
    paintName: 'Stealth Grey',
    interiorName: 'All Black',
    year: 2026,
    odometerMiles: 12,
    rangeMiles: 311,
    zeroToSixty: '4.8 s',
    deliveryWindow: '48h Express',
    location: 'San Francisco Hub',
    price: 47990,
    monthlyEst: 629,
    image: '/src/assets/images/tesla_model_y_1797266069774.jpg',
    availability: 'Ready for Dispatch',
  },
  {
    id: 'inv-m3-02',
    stockCode: 'TD-M3-2814',
    modelId: 'model-3',
    modelName: 'Model 3',
    category: 'Sedan',
    trimName: 'Long Range AWD',
    paintName: 'Pearl White Multi-Coat',
    interiorName: 'Black & White',
    year: 2026,
    odometerMiles: 9,
    rangeMiles: 341,
    zeroToSixty: '4.2 s',
    deliveryWindow: '48h Express',
    location: 'Los Angeles Hub',
    price: 49490,
    monthlyEst: 648,
    image: '/src/assets/images/tesla_model_3_1797266069205.jpg',
    availability: 'Ready for Dispatch',
  },
  {
    id: 'inv-ms-03',
    stockCode: 'TD-MS-7720',
    modelId: 'model-s',
    modelName: 'Model S',
    category: 'Sedan',
    trimName: 'Plaid',
    paintName: 'Ultra Red',
    interiorName: 'All Black Carbon',
    year: 2026,
    odometerMiles: 14,
    rangeMiles: 359,
    zeroToSixty: '1.99 s',
    deliveryWindow: '72h Enclosed',
    location: 'Austin Hub',
    price: 96990,
    monthlyEst: 1305,
    image: HERO_SHOWROOM_IMAGE,
    availability: '1 Unit Remaining',
  },
  {
    id: 'inv-mx-04',
    stockCode: 'TD-MX-5518',
    modelId: 'model-x',
    modelName: 'Model X',
    category: 'SUV',
    trimName: 'All-Wheel Drive',
    paintName: 'Deep Blue Metallic',
    interiorName: 'Black & White (6-Seat)',
    year: 2026,
    odometerMiles: 11,
    rangeMiles: 329,
    zeroToSixty: '3.8 s',
    deliveryWindow: '72h Enclosed',
    location: 'Miami Hub',
    price: 87490,
    monthlyEst: 1169,
    image: '/src/assets/images/tesla_model_x_1797266069410.jpg',
    availability: 'Ready for Dispatch',
  },
  {
    id: 'inv-ct-05',
    stockCode: 'TD-CT-9034',
    modelId: 'cybertruck',
    modelName: 'Cybertruck',
    category: 'Truck',
    trimName: 'Cyberbeast',
    paintName: 'Brushed Stainless Steel',
    interiorName: 'Tactical Grey',
    year: 2026,
    odometerMiles: 18,
    rangeMiles: 320,
    zeroToSixty: '2.6 s',
    deliveryWindow: '72h Enclosed',
    location: 'Scottsdale Hub',
    price: 99990,
    monthlyEst: 1349,
    image: '/src/assets/images/tesla_cybertruck_1797266071591.jpg',
    availability: 'Immediate Allocation',
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateOrderRef(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `TD-2026-${digits}`;
}

export function buildWhatsAppMessage(
  order: OrderDraft,
  settings: WhatsAppSettings = DEFAULT_WHATSAPP_SETTINGS
): string {
  const modelGuide =
    settings.modelGuides[order.modelId] || DEFAULT_WHATSAPP_SETTINGS.modelGuides[order.modelId];

  if (order.source === 'test-drive') {
    return [
      `Hello ${settings.conciergeLabel},`,
      `I would like to book a test drive and learn how to order a Tesla ${order.modelName}.`,
      ``,
      `Ref: ${order.referenceId}`,
      `Model: Tesla ${order.modelName} (${order.trimName})`,
      `Name: ${order.buyerName}`,
      `City: ${order.deliveryCity}`,
      order.scheduledSlot ? `Preferred Window: ${order.scheduledSlot}` : '',
      ``,
      `How to get this ${order.modelName}:`,
      modelGuide,
    ]
      .filter(Boolean)
      .join('\n');
  }

  return [
    `Hello ${settings.conciergeLabel}, I'd like to order this Tesla:`,
    ``,
    `Order Ref: ${order.referenceId}`,
    order.stockCode ? `Stock Unit: ${order.stockCode}` : 'Build Type: Custom Allocation',
    `Vehicle: Tesla ${order.modelName} — ${order.trimName}`,
    `Exterior: ${order.paintName}`,
    `Interior: ${order.interiorName}`,
    `Payment: ${order.paymentMode}`,
    `Price: ${formatCurrency(order.totalPrice)} (Est. ${formatCurrency(order.monthlyEst)}/mo)`,
    ``,
    `Buyer: ${order.buyerName}`,
    `Delivery City: ${order.deliveryCity}`,
    order.tradeInNote ? `Trade-In: ${order.tradeInNote}` : '',
    ``,
    `How to get this Tesla ${order.modelName}:`,
    modelGuide,
    ``,
    `Please send VIN confirmation, reservation steps, and delivery timeline.`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildWhatsAppOrderUrl(
  order: OrderDraft,
  settings: WhatsAppSettings = DEFAULT_WHATSAPP_SETTINGS
): string {
  const digits = settings.whatsappDigits || DEFAULT_WHATSAPP_SETTINGS.whatsappDigits;
  const message = buildWhatsAppMessage(order, settings);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export interface SmartWhatsAppContext {
  destinationCountryName: string;
  languageLabel: string;
  currencyCode: string;
  convertedPriceLabel?: string;
  modelYear?: number;
  vehicleCondition?: string;
  purchasePreference?: string;
  originPreference?: string;
  additionalInstructions?: string;
  recipientDigits: string;
  recipientDeskName: string;
  regionalGuideNote?: string;
}

export function buildSmartWhatsAppMessage(
  order: OrderDraft,
  settings: WhatsAppSettings,
  context?: SmartWhatsAppContext
): string {
  if (!context) {
    return buildWhatsAppMessage(order, settings);
  }

  const modelGuide =
    settings.modelGuides[order.modelId] || DEFAULT_WHATSAPP_SETTINGS.modelGuides[order.modelId];

  const lines = [
    `Hello ${context.recipientDeskName || settings.conciergeLabel},`,
    order.source === 'test-drive'
      ? `I would like to schedule a test drive and enquire about ordering a Tesla ${order.modelName}.`
      : `I would like to submit a Tesla ${order.modelName} enquiry:`,
    ``,
    `Enquiry Ref: ${order.referenceId}`,
    order.stockCode ? `Stock Unit: ${order.stockCode}` : '',
    `Customer Name: ${order.buyerName}`,
    `Destination Country: ${context.destinationCountryName}`,
    `Preferred Language: ${context.languageLabel}`,
    `Preferred Currency: ${context.currencyCode}`,
    `Tesla Model: Tesla ${order.modelName}`,
    `Model Year: ${context.modelYear ?? 2026}`,
    `Trim: ${order.trimName}`,
    `Exterior Colour: ${order.paintName}`,
    `Interior Finish: ${order.interiorName}`,
    `Vehicle Condition: ${context.vehicleCondition ?? 'New'}`,
    `Purchase Preference: ${context.purchasePreference ?? order.paymentMode}`,
    `Vehicle Origin Preference: ${context.originPreference ?? 'Local Market / Closest Hub'}`,
    `Delivery Destination: ${order.deliveryCity} (${context.destinationCountryName})`,
    context.convertedPriceLabel
      ? `Reference Price: ${formatCurrency(order.totalPrice)} USD (${context.convertedPriceLabel} indicative)`
      : `Reference Price: ${formatCurrency(order.totalPrice)} USD`,
    order.tradeInNote ? `Trade-In Note: ${order.tradeInNote}` : '',
    order.scheduledSlot ? `Preferred Test Drive Slot: ${order.scheduledSlot}` : '',
    context.additionalInstructions ? `Additional Instructions: ${context.additionalInstructions}` : '',
    ``,
    `How to get this Tesla ${order.modelName}:`,
    modelGuide,
    context.regionalGuideNote ? `Regional Desk Guidance: ${context.regionalGuideNote}` : '',
    ``,
    `Please confirm market availability, exact landed price, and next steps.`,
  ];

  return lines.filter((line) => line !== '').join('\n');
}

export function buildSmartWhatsAppUrl(
  order: OrderDraft,
  settings: WhatsAppSettings,
  context?: SmartWhatsAppContext
): string {
  const digits =
    context?.recipientDigits || settings.whatsappDigits || DEFAULT_WHATSAPP_SETTINGS.whatsappDigits;
  const message = buildSmartWhatsAppMessage(order, settings, context);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

