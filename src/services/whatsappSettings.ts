import {
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import {db, handleFirestoreError, OperationType} from '../lib/firebase';

export type ModelGuideKey = 'model-3' | 'model-y' | 'model-s' | 'model-x' | 'cybertruck';

export type ModelGuideMap = Record<ModelGuideKey, string>;

export interface WhatsAppSettings {
  whatsappDigits: string;
  displayPhone: string;
  conciergeLabel: string;
  modelGuides: ModelGuideMap;
  updatedAt?: Date | null;
  updatedBy?: string;
}

export const SETTINGS_DOC_PATH = 'settings/whatsapp';

export const WHATSAPP_DIGITS_REGEX = /^[1-9][0-9]{6,15}$/;

export const DEFAULT_WHATSAPP_SETTINGS: WhatsAppSettings = {
  whatsappDigits: '14158904210',
  displayPhone: '+1 (415) 890-4210',
  conciergeLabel: 'Tesla Direct Concierge',
  modelGuides: {
    'model-3':
      'Available for 48h Express hub pickup or home carrier delivery. Reserve with $250 refundable hold after VIN confirmation.',
    'model-y':
      'In-stock Long Range and Performance units ready for 48h dispatch. Trade-in valuation and 72-mo financing confirmed in chat.',
    'model-s':
      'Enclosed climate-controlled delivery in 72h. Dedicated Plaid specialist assigns VIN and walk-through schedule.',
    'model-x':
      '5-seat and 6-seat configurations available for 72h enclosed delivery. Includes home Wall Connector coordination.',
    cybertruck:
      'Priority Foundation and All-Wheel Drive allocations available. Specialist confirms build sheet, delivery hub, and wire/finance steps.',
  },
  updatedAt: null,
  updatedBy: '',
};

export function sanitizePhoneDigits(input: string): string {
  const digits = input.replace(/\D+/g, '');
  return digits.replace(/^0+/, '');
}

export function validateWhatsAppSettingsInput(
  rawDigits: string,
  displayPhone: string,
  conciergeLabel: string,
  modelGuides: ModelGuideMap
): string | null {
  const digits = sanitizePhoneDigits(rawDigits);
  if (!WHATSAPP_DIGITS_REGEX.test(digits)) {
    return 'Enter a valid international WhatsApp number with country code (7 to 16 digits, e.g. +1 415 890 4210).';
  }
  const cleanDisplay = displayPhone.trim();
  if (cleanDisplay.length < 7 || cleanDisplay.length > 28) {
    return 'Display phone number must be between 7 and 28 characters.';
  }
  const cleanLabel = conciergeLabel.trim();
  if (cleanLabel.length < 2 || cleanLabel.length > 64) {
    return 'Concierge label must be between 2 and 64 characters.';
  }
  const requiredKeys: ModelGuideKey[] = [
    'model-3',
    'model-y',
    'model-s',
    'model-x',
    'cybertruck',
  ];
  for (const key of requiredKeys) {
    const text = (modelGuides[key] || '').trim();
    if (text.length < 4 || text.length > 240) {
      return `Acquisition instructions for ${key} must be between 4 and 240 characters.`;
    }
  }
  return null;
}

export function subscribeToWhatsAppSettings(
  onUpdate: (settings: WhatsAppSettings) => void,
  onError?: (err: Error) => void
): () => void {
  const docRef = doc(db, 'settings', 'whatsapp');

  return onSnapshot(
    docRef,
    (snapshot) => {
      if (!snapshot.exists()) {
        onUpdate(DEFAULT_WHATSAPP_SETTINGS);
        return;
      }

      const data = snapshot.data();
      const rawUpdatedAt = data.updatedAt as Timestamp | undefined;

      onUpdate({
        whatsappDigits:
          typeof data.whatsappDigits === 'string' && WHATSAPP_DIGITS_REGEX.test(data.whatsappDigits)
            ? data.whatsappDigits
            : DEFAULT_WHATSAPP_SETTINGS.whatsappDigits,
        displayPhone:
          typeof data.displayPhone === 'string' && data.displayPhone.trim().length > 0
            ? data.displayPhone
            : DEFAULT_WHATSAPP_SETTINGS.displayPhone,
        conciergeLabel:
          typeof data.conciergeLabel === 'string' && data.conciergeLabel.trim().length > 0
            ? data.conciergeLabel
            : DEFAULT_WHATSAPP_SETTINGS.conciergeLabel,
        modelGuides: {
          'model-3':
            data.modelGuides?.['model-3'] ?? DEFAULT_WHATSAPP_SETTINGS.modelGuides['model-3'],
          'model-y':
            data.modelGuides?.['model-y'] ?? DEFAULT_WHATSAPP_SETTINGS.modelGuides['model-y'],
          'model-s':
            data.modelGuides?.['model-s'] ?? DEFAULT_WHATSAPP_SETTINGS.modelGuides['model-s'],
          'model-x':
            data.modelGuides?.['model-x'] ?? DEFAULT_WHATSAPP_SETTINGS.modelGuides['model-x'],
          cybertruck:
            data.modelGuides?.cybertruck ?? DEFAULT_WHATSAPP_SETTINGS.modelGuides.cybertruck,
        },
        updatedAt: rawUpdatedAt ? rawUpdatedAt.toDate() : null,
        updatedBy: typeof data.updatedBy === 'string' ? data.updatedBy : '',
      });
    },
    (error) => {
      if (onError) {
        onError(error instanceof Error ? error : new Error(String(error)));
      }
      handleFirestoreError(error, OperationType.GET, SETTINGS_DOC_PATH);
    }
  );
}

export async function saveWhatsAppSettings(
  settings: {
    whatsappDigits: string;
    displayPhone: string;
    conciergeLabel: string;
    modelGuides: ModelGuideMap;
  },
  adminEmail: string
): Promise<void> {
  const cleanDigits = sanitizePhoneDigits(settings.whatsappDigits);
  const cleanDisplay = settings.displayPhone.trim();
  const cleanLabel = settings.conciergeLabel.trim();
  const cleanGuides: ModelGuideMap = {
    'model-3': settings.modelGuides['model-3'].trim().slice(0, 240),
    'model-y': settings.modelGuides['model-y'].trim().slice(0, 240),
    'model-s': settings.modelGuides['model-s'].trim().slice(0, 240),
    'model-x': settings.modelGuides['model-x'].trim().slice(0, 240),
    cybertruck: settings.modelGuides.cybertruck.trim().slice(0, 240),
  };

  const validationError = validateWhatsAppSettingsInput(
    cleanDigits,
    cleanDisplay,
    cleanLabel,
    cleanGuides
  );
  if (validationError) {
    throw new Error(validationError);
  }

  try {
    await setDoc(doc(db, 'settings', 'whatsapp'), {
      whatsappDigits: cleanDigits,
      displayPhone: cleanDisplay,
      conciergeLabel: cleanLabel,
      modelGuides: cleanGuides,
      updatedAt: serverTimestamp(),
      updatedBy: adminEmail,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, SETTINGS_DOC_PATH);
  }
}
