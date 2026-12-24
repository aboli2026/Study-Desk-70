export type AccentColorId = 'black' | 'blue' | 'green' | 'purple' | 'red' | 'orange';

export interface AccentColorOption {
  id: AccentColorId;
  label: string;
  swatch: string;
  darkSwatch: string;
  isDefault?: boolean;
}

export const ACCENT_STORAGE_KEY = 'study_accent_color';
export const ACCENT_CHANGE_EVENT = 'study_accent_color_changed';
export const DEFAULT_ACCENT_COLOR: AccentColorId = 'black';

export const ACCENT_COLORS: AccentColorOption[] = [
  {
    id: 'black',
    label: 'مشکی',
    swatch: '#171717',
    darkSwatch: '#ffffff',
    isDefault: true,
  },
  {
    id: 'blue',
    label: 'آبی',
    swatch: '#2563eb',
    darkSwatch: '#3b82f6',
  },
  {
    id: 'green',
    label: 'سبز',
    swatch: '#16a34a',
    darkSwatch: '#22c55e',
  },
  {
    id: 'purple',
    label: 'بنفش',
    swatch: '#7c3aed',
    darkSwatch: '#8b5cf6',
  },
  {
    id: 'red',
    label: 'قرمز',
    swatch: '#dc2626',
    darkSwatch: '#ef4444',
  },
  {
    id: 'orange',
    label: 'نارنجی',
    swatch: '#ea580c',
    darkSwatch: '#f97316',
  },
];

const VALID_ACCENT_IDS = new Set<AccentColorId>(ACCENT_COLORS.map((c) => c.id));

export function isValidAccentColor(value: unknown): value is AccentColorId {
  return typeof value === 'string' && VALID_ACCENT_IDS.has(value as AccentColorId);
}

export function getSavedAccentColor(): AccentColorId {
  try {
    const saved = localStorage.getItem(ACCENT_STORAGE_KEY);
    if (isValidAccentColor(saved)) return saved;
  } catch {}
  return DEFAULT_ACCENT_COLOR;
}

export function applyAccentColor(color: AccentColorId): void {
  if (typeof document === 'undefined') return;
  const safeColor = isValidAccentColor(color) ? color : DEFAULT_ACCENT_COLOR;
  document.documentElement.setAttribute('data-accent', safeColor);
}

export function setAccentColor(color: AccentColorId): void {
  const safeColor = isValidAccentColor(color) ? color : DEFAULT_ACCENT_COLOR;
  try {
    localStorage.setItem(ACCENT_STORAGE_KEY, safeColor);
  } catch {}
  applyAccentColor(safeColor);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(ACCENT_CHANGE_EVENT));
  }
}

export function getAccentColorOption(id: AccentColorId): AccentColorOption {
  return ACCENT_COLORS.find((c) => c.id === id) || ACCENT_COLORS[0];
}
