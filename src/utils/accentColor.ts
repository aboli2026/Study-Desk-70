export type AccentColorId = 'black' | 'blue' | 'green' | 'purple' | 'red' | 'orange';

export interface AccentColorOption {
  id: AccentColorId;
  label: string;
  swatch: string;
  swatchGradient: string;
  darkSwatch: string;
  darkSwatchGradient: string;
  glow: string;
  darkGlow: string;
  isDefault?: boolean;
}

export const ACCENT_STORAGE_KEY = 'study_accent_color';
export const ACCENT_CHANGE_EVENT = 'study_accent_color_changed';
export const DEFAULT_ACCENT_COLOR: AccentColorId = 'black';

export const ACCENT_COLORS: AccentColorOption[] = [
  {
    id: 'black',
    label: 'مشکی',
    swatch: '#18181b',
    swatchGradient: 'linear-gradient(155deg, #323238 0%, #141417 55%, #09090b 100%)',
    darkSwatch: '#f4f4f6',
    darkSwatchGradient: 'linear-gradient(155deg, #ffffff 0%, #ececf0 55%, #d6d6de 100%)',
    glow: 'rgba(24, 24, 27, 0.34)',
    darkGlow: 'rgba(255, 255, 255, 0.32)',
    isDefault: true,
  },
  {
    id: 'blue',
    label: 'آبی',
    swatch: '#2563eb',
    swatchGradient: 'linear-gradient(155deg, #4b8bff 0%, #2563eb 55%, #1a49b8 100%)',
    darkSwatch: '#3b82f6',
    darkSwatchGradient: 'linear-gradient(155deg, #6ba3ff 0%, #3b82f6 52%, #1d4ed8 100%)',
    glow: 'rgba(37, 99, 235, 0.42)',
    darkGlow: 'rgba(59, 130, 246, 0.48)',
  },
  {
    id: 'green',
    label: 'سبز',
    swatch: '#0d9468',
    swatchGradient: 'linear-gradient(155deg, #2cc392 0%, #0d9468 55%, #087250 100%)',
    darkSwatch: '#10b981',
    darkSwatchGradient: 'linear-gradient(155deg, #47dea9 0%, #10b981 52%, #058a62 100%)',
    glow: 'rgba(13, 148, 104, 0.40)',
    darkGlow: 'rgba(16, 185, 129, 0.46)',
  },
  {
    id: 'purple',
    label: 'بنفش',
    swatch: '#6d39e6',
    swatchGradient: 'linear-gradient(155deg, #986dff 0%, #6d39e6 55%, #5124bd 100%)',
    darkSwatch: '#8b5cf6',
    darkSwatchGradient: 'linear-gradient(155deg, #b392ff 0%, #8b5cf6 52%, #6331d6 100%)',
    glow: 'rgba(109, 57, 230, 0.42)',
    darkGlow: 'rgba(139, 92, 246, 0.48)',
  },
  {
    id: 'red',
    label: 'قرمز',
    swatch: '#d12846',
    swatchGradient: 'linear-gradient(155deg, #f25772 0%, #d12846 55%, #a81b35 100%)',
    darkSwatch: '#e11d48',
    darkSwatchGradient: 'linear-gradient(155deg, #fb6081 0%, #e11d48 52%, #b31237 100%)',
    glow: 'rgba(209, 40, 70, 0.40)',
    darkGlow: 'rgba(225, 29, 72, 0.46)',
  },
  {
    id: 'orange',
    label: 'نارنجی',
    swatch: '#de5b18',
    swatchGradient: 'linear-gradient(155deg, #ff8b4a 0%, #de5b18 55%, #b8420c 100%)',
    darkSwatch: '#f06a22',
    darkSwatchGradient: 'linear-gradient(155deg, #ffa066 0%, #f06a22 52%, #c94c0d 100%)',
    glow: 'rgba(222, 91, 24, 0.42)',
    darkGlow: 'rgba(240, 106, 34, 0.48)',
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
