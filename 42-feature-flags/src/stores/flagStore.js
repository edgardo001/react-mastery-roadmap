import { create } from 'zustand';

const STORAGE_KEY = 'feature-flags';

const DEFAULT_FLAGS = {
  newDashboard: {
    key: 'newDashboard',
    name: 'Nuevo Dashboard',
    description: 'Muestra el nuevo diseño del dashboard',
    type: 'boolean',
    enabled: false,
  },
  darkMode: {
    key: 'darkMode',
    name: 'Modo Oscuro',
    description: 'Activa el tema oscuro global',
    type: 'boolean',
    enabled: true,
  },
  betaSearch: {
    key: 'betaSearch',
    name: 'Búsqueda Beta',
    description: 'Nuevo motor de búsqueda experimental (50% de usuarios)',
    type: 'percentage',
    enabled: true,
    percentage: 50,
  },
  premiumFeature: {
    key: 'premiumFeature',
    name: 'Funcionalidad Premium',
    description: 'Acceso anticipado a funciones premium para admins',
    type: 'targeting',
    enabled: true,
    targeting: { groups: ['admin', 'beta'] },
  },
};

function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return { ...DEFAULT_FLAGS, ...parsed };
    }
  } catch {}
  return DEFAULT_FLAGS;
}

function saveToStorage(flags) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(flags));
  } catch {}
}

function hashUserId(userId) {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    const char = userId.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash) % 100;
}

export const useFlagStore = create((set, get) => ({
  flags: loadFromStorage(),

  loadFlags: () => {
    set({ flags: loadFromStorage() });
  },

  updateFlag: (key, config) => {
    set((state) => {
      const updated = {
        ...state.flags,
        [key]: { ...state.flags[key], ...config },
      };
      saveToStorage(updated);
      return { flags: updated };
    });
  },

  isEnabled: (key, context = {}) => {
    const flag = get().flags[key];
    if (!flag) return false;
    if (!flag.enabled) return false;

    if (flag.type === 'boolean') return true;

    if (flag.type === 'percentage') {
      const userId = context.userId || 'anonymous';
      return hashUserId(userId) < flag.percentage;
    }

    if (flag.type === 'targeting') {
      const userGroups = context.groups || [];
      const targetGroups = flag.targeting?.groups || [];
      return targetGroups.some((g) => userGroups.includes(g));
    }

    return false;
  },

  resetFlags: () => {
    saveToStorage(DEFAULT_FLAGS);
    set({ flags: DEFAULT_FLAGS });
  },

  exportFlags: () => {
    return JSON.stringify(get().flags, null, 2);
  },

  importFlags: (json) => {
    try {
      const parsed = JSON.parse(json);
      const merged = { ...get().flags, ...parsed };
      saveToStorage(merged);
      set({ flags: merged });
    } catch {
      alert('JSON inválido');
    }
  },
}));
