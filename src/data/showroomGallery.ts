import {DeliveryGalleryItem} from '../services/globalPlatformService';
import {ModelGuideKey} from '../services/whatsappSettings';

export type ShowroomShotCategory =
  | 'Exterior'
  | 'Interior'
  | 'Details'
  | 'Lifestyle'
  | 'Deliveries';

export type ShowroomModelKey =
  | 'Model 3'
  | 'Model Y'
  | 'Model S'
  | 'Model X'
  | 'Cybertruck';

export type ShowroomModelFilter = 'All' | ShowroomModelKey;
export type ShowroomCategoryFilter = 'All' | ShowroomShotCategory;

export interface HeroShowcaseSlide {
  id: string;
  modelName: string;
  subtitle: string;
  imageUrl: string;
  alt: string;
  objectPosition?: string;
}

export interface ShowroomGalleryPhoto {
  id: string;
  title: string;
  caption: string;
  modelName: string;
  modelKey: ShowroomModelKey;
  category: ShowroomShotCategory;
  location: string;
  imageUrl: string;
  isAdminDelivery?: boolean;
}

export interface ModelAngleShot {
  id: string;
  label: string;
  imageUrl: string;
  alt: string;
}

export interface ShowroomAssetPreset {
  label: string;
  modelName: string;
  imageUrl: string;
}

export const HERO_SHOWCASE_SLIDES: HeroShowcaseSlide[] = [
  {
    id: 'hero-lineup',
    modelName: 'Model S Plaid & Model Y',
    subtitle: 'Architectural Flagship Showroom',
    imageUrl: '/src/assets/images/hero_showroom_lineup_1797871174997.jpg',
    alt: 'Ultra Red Tesla Model S Plaid and Stealth Grey Model Y parked inside a minimalist glass and concrete international showroom',
    objectPosition: 'object-center',
  },
  {
    id: 'hero-plaid',
    modelName: 'Model S Plaid',
    subtitle: '1,020 hp Tri-Motor Flagship',
    imageUrl: '/src/assets/images/hero_tesla_flagship_1797266069730.jpg',
    alt: 'Ultra Red Tesla Model S Plaid parked inside a minimalist dark architectural concrete showroom',
    objectPosition: 'object-center',
  },
  {
    id: 'hero-modelx',
    modelName: 'Model X Plaid',
    subtitle: 'Falcon Wing Architectural Showcase',
    imageUrl: '/src/assets/images/tesla_modelx_falcon_1797871175926.jpg',
    alt: 'Deep Blue Metallic Tesla Model X parked outside a modern glass residence at twilight with Falcon Wing doors open',
    objectPosition: 'object-center',
  },
  {
    id: 'hero-cybertruck',
    modelName: 'Cybertruck',
    subtitle: 'Stainless Exoskeleton · All-Terrain',
    imageUrl: '/src/assets/images/tesla_cybertruck_dusk_1797871175699.jpg',
    alt: 'Stainless steel Tesla Cybertruck with glowing front lightbar parked on a dark basalt ridge at twilight',
    objectPosition: 'object-center',
  },
];

export const SHOWROOM_ASSET_PRESETS: ShowroomAssetPreset[] = [
  {
    label: 'Flagship Showroom Lineup (Model S & Y)',
    modelName: 'Model S Plaid',
    imageUrl: '/src/assets/images/hero_showroom_lineup_1797871174997.jpg',
  },
  {
    label: 'Model S Plaid Studio',
    modelName: 'Model S Plaid',
    imageUrl: '/src/assets/images/hero_tesla_flagship_1797266069730.jpg',
  },
  {
    label: 'Minimalist Cabin Interior',
    modelName: 'Model S',
    imageUrl: '/src/assets/images/tesla_cabin_interior_1797871174949.jpg',
  },
  {
    label: 'Model 3 Highland Studio',
    modelName: 'Model 3',
    imageUrl: '/src/assets/images/tesla_model_3_1797266069205.jpg',
  },
  {
    label: 'Model 3 Coastal Highway',
    modelName: 'Model 3',
    imageUrl: '/src/assets/images/tesla_model3_lifestyle_1797871176158.jpg',
  },
  {
    label: 'Model Y Studio Exterior',
    modelName: 'Model Y',
    imageUrl: '/src/assets/images/tesla_model_y_1797266069774.jpg',
  },
  {
    label: 'Model Y Performance Wheel Detail',
    modelName: 'Model Y',
    imageUrl: '/src/assets/images/tesla_modely_detail_1797871175316.jpg',
  },
  {
    label: 'Model X Studio Exterior',
    modelName: 'Model X',
    imageUrl: '/src/assets/images/tesla_model_x_1797266069410.jpg',
  },
  {
    label: 'Model X Falcon Wing Residence',
    modelName: 'Model X',
    imageUrl: '/src/assets/images/tesla_modelx_falcon_1797871175926.jpg',
  },
  {
    label: 'Cybertruck Studio Exterior',
    modelName: 'Cybertruck',
    imageUrl: '/src/assets/images/tesla_cybertruck_1797266071591.jpg',
  },
  {
    label: 'Cybertruck Twilight Ridge',
    modelName: 'Cybertruck',
    imageUrl: '/src/assets/images/tesla_cybertruck_dusk_1797871175699.jpg',
  },
];

export const MODEL_ANGLE_GALLERIES: Record<ModelGuideKey, ModelAngleShot[]> = {
  'model-3': [
    {
      id: 'm3-studio',
      label: 'Studio Exterior',
      imageUrl: '/src/assets/images/tesla_model_3_1797266069205.jpg',
      alt: 'Tesla Model 3 Highland three-quarter studio exterior',
    },
    {
      id: 'm3-road',
      label: 'Coastal Drive',
      imageUrl: '/src/assets/images/tesla_model3_lifestyle_1797871176158.jpg',
      alt: 'Pearl White Tesla Model 3 driving on a coastal fjord highway',
    },
    {
      id: 'm3-cabin',
      label: 'Glass Cabin',
      imageUrl: '/src/assets/images/tesla_cabin_interior_1797871174949.jpg',
      alt: 'Minimalist Tesla electric vehicle interior with panoramic glass roof',
    },
  ],
  'model-y': [
    {
      id: 'my-studio',
      label: 'Studio Exterior',
      imageUrl: '/src/assets/images/tesla_model_y_1797266069774.jpg',
      alt: 'Tesla Model Y exterior view',
    },
    {
      id: 'my-wheel',
      label: 'Wheel & Caliper',
      imageUrl: '/src/assets/images/tesla_modely_detail_1797871175316.jpg',
      alt: 'Tesla Model Y Performance forged 21-inch wheel and red brake caliper close-up',
    },
    {
      id: 'my-showroom',
      label: 'Showroom Pairing',
      imageUrl: '/src/assets/images/hero_showroom_lineup_1797871174997.jpg',
      alt: 'Stealth Grey Tesla Model Y beside Model S Plaid inside flagship showroom',
    },
  ],
  'model-s': [
    {
      id: 'ms-studio',
      label: 'Studio Flagship',
      imageUrl: '/src/assets/images/hero_tesla_flagship_1797266069730.jpg',
      alt: 'Ultra Red Tesla Model S Plaid in minimalist showroom',
    },
    {
      id: 'ms-cabin',
      label: 'Cabin Interior',
      imageUrl: '/src/assets/images/tesla_cabin_interior_1797871174949.jpg',
      alt: 'Tesla Model S carbon fiber cockpit and panoramic glass roof',
    },
    {
      id: 'ms-lineup',
      label: 'Evening Gallery',
      imageUrl: '/src/assets/images/hero_showroom_lineup_1797871174997.jpg',
      alt: 'Tesla Model S Plaid parked inside glass and concrete evening gallery',
    },
  ],
  'model-x': [
    {
      id: 'mx-studio',
      label: 'Studio Exterior',
      imageUrl: '/src/assets/images/tesla_model_x_1797266069410.jpg',
      alt: 'Tesla Model X exterior profile',
    },
    {
      id: 'mx-falcon',
      label: 'Falcon Wing Doors',
      imageUrl: '/src/assets/images/tesla_modelx_falcon_1797871175926.jpg',
      alt: 'Deep Blue Metallic Tesla Model X with Falcon Wing doors open at dusk',
    },
    {
      id: 'mx-cabin',
      label: 'Interior Panorama',
      imageUrl: '/src/assets/images/tesla_cabin_interior_1797871174949.jpg',
      alt: 'Tesla flagship cabin seating and central display',
    },
  ],
  cybertruck: [
    {
      id: 'ct-studio',
      label: 'Studio Profile',
      imageUrl: '/src/assets/images/tesla_cybertruck_1797266071591.jpg',
      alt: 'Tesla Cybertruck brushed stainless steel studio angle',
    },
    {
      id: 'ct-dusk',
      label: 'Twilight Ridge',
      imageUrl: '/src/assets/images/tesla_cybertruck_dusk_1797871175699.jpg',
      alt: 'Tesla Cybertruck with front lightbar illuminated at blue hour',
    },
    {
      id: 'ct-detail',
      label: 'Performance Alloy',
      imageUrl: '/src/assets/images/tesla_modely_detail_1797871175316.jpg',
      alt: 'Forged wheel and braking hardware engineering detail',
    },
  ],
};

export const CURATED_SHOWROOM_GALLERY: ShowroomGalleryPhoto[] = [
  {
    id: 'curated-lineup',
    title: 'Global Flagship Showroom Lineup',
    caption: 'Ultra Red Model S Plaid paired with Stealth Grey Model Y inside our twilight gallery.',
    modelName: 'Model S Plaid',
    modelKey: 'Model S',
    category: 'Exterior',
    location: 'Zurich Flagship Gallery',
    imageUrl: '/src/assets/images/hero_showroom_lineup_1797871174997.jpg',
  },
  {
    id: 'curated-m3-coastal',
    title: 'Model 3 Highland Coastal Tourer',
    caption: 'Pearl White Multi-Coat Highland edition photographed along a Nordic fjord highway.',
    modelName: 'Model 3 Performance',
    modelKey: 'Model 3',
    category: 'Lifestyle',
    location: 'Bergen, Norway',
    imageUrl: '/src/assets/images/tesla_model3_lifestyle_1797871176158.jpg',
  },
  {
    id: 'curated-cabin-interior',
    title: 'Panoramic Glass & Carbon Cabin',
    caption: 'Sculpted vegan seating, acoustic suede headliner, matte carbon trim, and central display.',
    modelName: 'Model S',
    modelKey: 'Model S',
    category: 'Interior',
    location: 'Interior Architecture',
    imageUrl: '/src/assets/images/tesla_cabin_interior_1797871174949.jpg',
  },
  {
    id: 'curated-mx-falcon',
    title: 'Falcon Wing Architectural Arrival',
    caption: 'Deep Blue Metallic Model X showcasing upward-articulating Falcon Wing rear doors at dusk.',
    modelName: 'Model X Plaid',
    modelKey: 'Model X',
    category: 'Lifestyle',
    location: 'Vancouver, Canada',
    imageUrl: '/src/assets/images/tesla_modelx_falcon_1797871175926.jpg',
  },
  {
    id: 'curated-my-wheel',
    title: '21-Inch Forged Turbine & Performance Caliper',
    caption: 'Close-up hardware study of staggered forged wheels, slotted rotors, and Stealth Grey bodywork.',
    modelName: 'Model Y Performance',
    modelKey: 'Model Y',
    category: 'Details',
    location: 'Pre-Delivery Inspection Studio',
    imageUrl: '/src/assets/images/tesla_modely_detail_1797871175316.jpg',
  },
  {
    id: 'curated-ct-dusk',
    title: 'Cybertruck Twilight Exoskeleton',
    caption: 'Cold-rolled stainless steel body panels and full-width white LED lightbar on volcanic basalt.',
    modelName: 'Cybertruck Dual Motor',
    modelKey: 'Cybertruck',
    category: 'Lifestyle',
    location: 'High Desert Test Route',
    imageUrl: '/src/assets/images/tesla_cybertruck_dusk_1797871175699.jpg',
  },
  {
    id: 'curated-ms-studio',
    title: 'Model S Plaid Studio Profile',
    caption: 'Wide-track stance and tri-motor flagship proportions under controlled architectural lighting.',
    modelName: 'Model S Plaid',
    modelKey: 'Model S',
    category: 'Exterior',
    location: 'Munich Delivery Hub',
    imageUrl: '/src/assets/images/hero_tesla_flagship_1797266069730.jpg',
  },
  {
    id: 'curated-m3-studio',
    title: 'Model 3 Aerodynamic Silhouette',
    caption: 'Updated front fascia, matrix headlamps, and acoustic glass engineered for long-distance efficiency.',
    modelName: 'Model 3 Long Range',
    modelKey: 'Model 3',
    category: 'Exterior',
    location: 'Rotterdam Port Hub',
    imageUrl: '/src/assets/images/tesla_model_3_1797266069205.jpg',
  },
  {
    id: 'curated-my-studio',
    title: 'Model Y Long Range Three-Quarter',
    caption: 'Versatile midsize electric SUV stance prepared for global allocation and rapid dispatch.',
    modelName: 'Model Y Long Range',
    modelKey: 'Model Y',
    category: 'Exterior',
    location: 'Los Angeles Hub',
    imageUrl: '/src/assets/images/tesla_model_y_1797266069774.jpg',
  },
  {
    id: 'curated-mx-studio',
    title: 'Model X Tri-Row Flagship',
    caption: 'Panoramic windshield sweeping seamlessly over the front cabin for uninterrupted visibility.',
    modelName: 'Model X',
    modelKey: 'Model X',
    category: 'Exterior',
    location: 'London Logistics Hub',
    imageUrl: '/src/assets/images/tesla_model_x_1797266069410.jpg',
  },
  {
    id: 'curated-ct-studio',
    title: 'Cybertruck Geometric Studio Angle',
    caption: 'Adaptive air suspension, armored glass, and stainless exoskeleton from a crisp three-quarter view.',
    modelName: 'Cybertruck Cyberbeast',
    modelKey: 'Cybertruck',
    category: 'Details',
    location: 'Austin Allocation Center',
    imageUrl: '/src/assets/images/tesla_cybertruck_1797266071591.jpg',
  },
];

export function inferModelKey(modelName: string, title = ''): ShowroomModelKey {
  const combined = `${modelName} ${title}`.toLowerCase();
  if (combined.includes('cybertruck')) return 'Cybertruck';
  if (combined.includes('model x')) return 'Model X';
  if (combined.includes('model s')) return 'Model S';
  if (combined.includes('model 3')) return 'Model 3';
  return 'Model Y';
}

export function inferShotCategory(
  title: string,
  modelName: string,
  isLiveAdminRecord: boolean
): ShowroomShotCategory {
  const combined = `${title} ${modelName}`.toLowerCase();
  if (combined.includes('interior') || combined.includes('cabin') || combined.includes('cockpit')) {
    return 'Interior';
  }
  if (
    combined.includes('wheel') ||
    combined.includes('detail') ||
    combined.includes('caliper') ||
    combined.includes('trim')
  ) {
    return 'Details';
  }
  if (
    combined.includes('coastal') ||
    combined.includes('dusk') ||
    combined.includes('residence') ||
    combined.includes('tour')
  ) {
    return 'Lifestyle';
  }
  if (
    isLiveAdminRecord ||
    combined.includes('handover') ||
    combined.includes('delivery') ||
    combined.includes('arrival')
  ) {
    return 'Deliveries';
  }
  return 'Exterior';
}

export function mergeAdminAndCuratedGallery(
  adminItems: DeliveryGalleryItem[]
): ShowroomGalleryPhoto[] {
  const hasLiveFirestoreItems = adminItems.some((item) => Boolean(item.createdAt));

  const adminMapped: ShowroomGalleryPhoto[] = adminItems
    .filter((item) => item.published !== false && item.imageUrl.trim().length > 0)
    .map((item) => {
      const isLive = Boolean(item.createdAt);
      const modelKey = inferModelKey(item.modelName, item.title);
      const category = inferShotCategory(item.title, item.modelName, isLive);
      return {
        id: `admin-${item.id}`,
        title: item.title,
        caption: `${item.modelName} prepared and photographed for ${item.destination}.`,
        modelName: item.modelName,
        modelKey,
        category,
        location: item.destination,
        imageUrl: item.imageUrl,
        isAdminDelivery: true,
      };
    });

  // If no live Firestore records exist yet, keep curated showroom photos first and add non-duplicate defaults
  const seenImages = new Set<string>();
  const merged: ShowroomGalleryPhoto[] = [];

  const ordered = hasLiveFirestoreItems
    ? [...adminMapped, ...CURATED_SHOWROOM_GALLERY]
    : [...CURATED_SHOWROOM_GALLERY, ...adminMapped];

  for (const photo of ordered) {
    const dedupeKey = `${photo.imageUrl}::${photo.title.toLowerCase()}`;
    if (seenImages.has(dedupeKey)) continue;
    // Also skip default fallback copies if curated already uses the same exact asset without a custom live title
    if (!hasLiveFirestoreItems && photo.isAdminDelivery) {
      const alreadyHasImage = CURATED_SHOWROOM_GALLERY.some(
        (curated) => curated.imageUrl === photo.imageUrl
      );
      if (alreadyHasImage) continue;
    }
    seenImages.add(dedupeKey);
    merged.push(photo);
  }

  return merged;
}

export function mapModelKeyToGuideId(modelKey: ShowroomModelKey): ModelGuideKey {
  switch (modelKey) {
    case 'Model 3':
      return 'model-3';
    case 'Model Y':
      return 'model-y';
    case 'Model S':
      return 'model-s';
    case 'Model X':
      return 'model-x';
    case 'Cybertruck':
      return 'cybertruck';
  }
}
