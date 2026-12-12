import { create } from "zustand";
import {
  VERSION,
  buildLog,
  collectRules,
  downloadBody,
  resolveUrl,
  RULES,
  type NetEvent,
  type Resolved,
  type Rule,
  type RuleCategory,
} from "@/lib/navegador/data";

export type Bookmark = {
  id: string;
  url: string;
  title: string;
  category: string;
  at: number;
};

export type HistoryItem = {
  id: string;
  url: string;
  title: string;
  at: number;
};

export type DownloadItem = {
  id: string;
  name: string;
  kind: string;
  progress: number;
  status: "active" | "paused" | "done" | "canceled";
  at: number;
};

export type TunnelScheme = "socks5" | "http" | "https" | "openvpn" | "wireguard";

export type Tunnel = {
  id: string;
  name: string;
  scheme: TunnelScheme;
  host: string;
  port: string;
  user: string;
};

const TUNNEL_SCHEMES: TunnelScheme[] = ["socks5", "http", "https", "openvpn", "wireguard"];

export type ProxyProfile = {
  enabled: boolean;
  scheme: "socks5" | "socks4" | "http" | "https";
  host: string;
  port: string;
  user: string;
  password: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
};

export type Tab = {
  id: string;
  url: string;
  title: string;
  pinned: boolean;
  blocked: number;
};

export type ClosedTab = {
  url: string;
  title: string;
  pinned: boolean;
  entries: string[];
  index: number;
};

type Stack = { entries: string[]; index: number };

const STORAGE_KEY = "navegador-x-session-v1";

const DEFAULT_BOOKMARKS: Bookmark[] = [
  {
    id: "bm-aurora",
    url: "https://aurora.news/",
    title: "Aurora Daily",
    category: "Noticias",
    at: 1760000000000,
  },
  {
    id: "bm-docs",
    url: "https://docs.kernel/arquitectura",
    title: "Arquitectura del kernel",
    category: "Docs",
    at: 1760000001000,
  },
  {
    id: "bm-pwa",
    url: "https://pwa.directory/",
    title: "Directorio PWA",
    category: "Apps",
    at: 1760000002000,
  },
];

function defaultTab(): Tab {
  return { id: "tab-home", url: "navegador://dashboard", title: "Dashboard", pinned: false, blocked: 0 };
}

function normalizeTunnel(raw: Tunnel): Tunnel[] {
  if (!raw || typeof raw.host !== "string" || typeof raw.port !== "string") return [];
  if (!TUNNEL_SCHEMES.includes(raw.scheme)) return [];
  const host = raw.host.trim();
  const port = String(raw.port).trim();
  const n = Number(port);
  if (!host || !Number.isInteger(n) || n < 1 || n > 65535) return [];
  return [
    {
      id: raw.id || `tun-${host}-${port}`,
      name: (raw.name || host).slice(0, 40),
      scheme: raw.scheme,
      host,
      port,
      user: typeof raw.user === "string" ? raw.user.slice(0, 80) : "",
    },
  ];
}

function normalizeTab(tab: Tab): Tab {
  return {
    id: tab.id,
    url: tab.url,
    title: tab.title || "Pestaña",
    pinned: Boolean(tab.pinned),
    blocked: Number(tab.blocked) || 0,
  };
}

export type BrowserState = {
  hydrated: boolean;
  theme: "dark" | "light";
  home: "navegador://dashboard" | "navegador://inicio";
  tabs: Tab[];
  activeId: string;
  stacks: Record<string, Stack>;
  bookmarks: Bookmark[];
  history: HistoryItem[];
  downloads: DownloadItem[];
  blockerOn: boolean;
  blockedTotal: number;
  requestLog: NetEvent[];
  logs: Record<string, NetEvent[]>;
  loadTimes: Record<string, number>;
  closedTabs: ClosedTab[];
  customRules: Rule[];
  disabledCategories: RuleCategory[];
  allowHosts: string[];
  proxy: ProxyProfile;
  tunnels: Tunnel[];
  activeTunnelId: string | null;
  vpnNode: string | null;
  mineSim: boolean;
  extensions: string[];
  installed: string[];
  notes: string;
  tasks: { id: string; text: string; done: boolean }[];
  messages: ChatMessage[];
  aiOpen: boolean;
  downloadsOpen: boolean;
  privacyOpen: boolean;
  xrayOpen: boolean;
  menuOpen: boolean;
  appMode: string | null;
  notice: string | null;
  loading: boolean;
  loadMs: number | null;
  focusNonce: number;
  querySeed: string;
  hydrate: () => void;
  go: (input: string, mode?: "push" | "replace") => void;
  back: () => void;
  forward: () => void;
  reload: () => void;
  newTab: (url?: string) => void;
  closeTab: (id: string) => void;
  selectTab: (id: string) => void;
  pinTab: (id: string) => void;
  duplicateTab: (id: string) => void;
  moveTab: (fromId: string, beforeId: string) => void;
  closeOthers: (id: string) => void;
  closeToRight: (id: string) => void;
  reopenTab: () => void;
  toggleCategory: (category: RuleCategory) => void;
  addCustomRule: (pattern: string) => void;
  removeCustomRule: (id: string) => void;
  toggleAllowHost: (host: string) => void;
  toggleBookmark: () => void;
  removeBookmark: (id: string) => void;
  toggleBlocker: () => void;
  setTheme: (theme: "dark" | "light") => void;
  setHome: (home: BrowserState["home"]) => void;
  setProxy: (patch: Partial<ProxyProfile>) => void;
  addTunnel: (input: Omit<Tunnel, "id">) => void;
  removeTunnel: (id: string) => void;
  useTunnel: (id: string | null) => void;
  setVpn: (id: string | null) => void;
  setMine: (on: boolean) => void;
  toggleExtension: (id: string) => void;
  installPwa: (id: string) => void;
  uninstallPwa: (id: string) => void;
  openApp: (id: string | null) => void;
  setNotes: (notes: string) => void;
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  startDownload: (kind: string) => void;
  setDownloadStatus: (id: string, status: DownloadItem["status"]) => void;
  ask: (text: string) => void;
  setPanel: (panel: "ai" | "downloads" | "privacy" | "xray" | "menu", open?: boolean) => void;
  clearNotice: () => void;
  clearHistory: () => void;
  focusAddress: () => void;
  exportSession: () => void;
};

let seq = 1;
function uid(prefix: string): string {
  seq += 1;
  return `${prefix}-${Date.now().toString(36)}-${seq}`;
}

let navToken = 0;
const timers = new Map<string, number>();

function stackOf(stacks: Record<string, Stack>, id: string, url: string): Stack {
  return stacks[id] ?? { entries: [url], index: 0 };
}

function persistable(state: BrowserState) {
  return {
    theme: state.theme,
    home: state.home,
    tabs: state.tabs,
    activeId: state.activeId,
    stacks: state.stacks,
    bookmarks: state.bookmarks,
    history: state.history.slice(0, 80),
    downloads: state.downloads.filter((item) => item.status !== "active"),
    blockerOn: state.blockerOn,
    blockedTotal: state.blockedTotal,
    customRules: state.customRules,
    disabledCategories: state.disabledCategories,
    allowHosts: state.allowHosts,
    closedTabs: state.closedTabs.slice(0, 12),
    proxy: { ...state.proxy, password: "" },
    tunnels: state.tunnels,
    activeTunnelId: state.activeTunnelId,
    vpnNode: state.vpnNode,
    extensions: state.extensions,
    installed: state.installed,
    notes: state.notes,
    tasks: state.tasks,
    messages: state.messages.slice(-40),
  };
}

function rulesFor(state: BrowserState) {
  return collectRules(state.extensions.includes("strict"), state.customRules, state.disabledCategories);
}

function applyNavigation(
  state: BrowserState,
  input: string,
  mode: "push" | "replace",
): Partial<BrowserState> {
  const resolved = resolveUrl(input);
  const tab = state.tabs.find((item) => item.id === state.activeId) ?? state.tabs[0];
  const stack = stackOf(state.stacks, tab.id, tab.url);
  let entries = stack.entries.slice(0, stack.index + 1);
  if (mode === "push") {
    if (entries[entries.length - 1] !== resolved.url) entries = [...entries, resolved.url];
  } else {
    entries = [...entries.slice(0, -1), resolved.url];
    if (entries.length === 0) entries = [resolved.url];
  }
  const index = entries.length - 1;
  const historyItem: HistoryItem = {
    id: uid("h"),
    url: resolved.url,
    title: resolved.title,
    at: Date.now(),
  };
  const sameAsLast = state.history[0]?.url === resolved.url;
  return {
    tabs: state.tabs.map((item) =>
      item.id === tab.id ? { ...item, url: resolved.url, title: resolved.title } : item,
    ),
    stacks: { ...state.stacks, [tab.id]: { entries, index } },
    history: sameAsLast ? state.history : [historyItem, ...state.history].slice(0, 80),
    loading: true,
    loadMs: null,
    requestLog: [],
    notice: null,
    querySeed: resolved.url,
  };
}

function finishLoad(token: number, resolved: Resolved, tabId: string) {
  const started = performance.now();
  window.setTimeout(() => {
    if (token !== navToken) return;
    const state = useBrowser.getState();
    if (!state.tabs.some((tab) => tab.id === tabId)) return;
    const rules = rulesFor(state);
    const log = buildLog(resolved, rules, state.blockerOn, state.allowHosts);
    const blocked = log.filter((item) => item.blocked).length;
    const ms = Math.max(1, Math.round(performance.now() - started));
    useBrowser.setState({
      tabs: state.tabs.map((tab) => (tab.id === tabId ? { ...tab, blocked } : tab)),
      logs: { ...state.logs, [tabId]: log },
      loadTimes: { ...state.loadTimes, [tabId]: ms },
      blockedTotal: state.blockedTotal + blocked,
      ...(state.activeId === tabId ? { loading: false, loadMs: ms, requestLog: log } : {}),
    });
  }, 280);
}

function beginLoad(tabId: string, resolved: Resolved) {
  navToken += 1;
  finishLoad(navToken, resolved, tabId);
}

function bootLoad() {
  if (typeof window === "undefined") return;
  const state = useBrowser.getState();
  const tab = state.tabs.find((item) => item.id === state.activeId) ?? state.tabs[0];
  beginLoad(tab.id, resolveUrl(tab?.url ?? "navegador://dashboard"));
}

const initialTab = defaultTab();

export const useBrowser = create<BrowserState>((set, get) => ({
  hydrated: false,
  theme: "dark",
  home: "navegador://dashboard",
  tabs: [initialTab],
  activeId: initialTab.id,
  stacks: { [initialTab.id]: { entries: [initialTab.url], index: 0 } },
  bookmarks: DEFAULT_BOOKMARKS,
  history: [],
  downloads: [],
  blockerOn: true,
  blockedTotal: 0,
  requestLog: [],
  logs: {},
  loadTimes: {},
  closedTabs: [],
  customRules: [],
  disabledCategories: [],
  allowHosts: [],
  proxy: { enabled: false, scheme: "socks5", host: "", port: "1080", user: "", password: "" },
  tunnels: [],
  activeTunnelId: null,
  vpnNode: null,
  mineSim: false,
  extensions: [],
  installed: [],
  notes: "",
  tasks: [
    { id: "task-seed-1", text: "Abrir el laboratorio de rastreo", done: false },
    { id: "task-seed-2", text: "Instalar Notas X", done: false },
  ],
  messages: [
    {
      id: "msg-seed",
      role: "assistant",
      text: "Soy el motor local de IA X. Puedo resumir la página abierta, marcarla o decirte qué canceló el bloqueador. No salgo a la red.",
    },
  ],
  aiOpen: false,
  downloadsOpen: false,
  privacyOpen: false,
  xrayOpen: false,
  menuOpen: false,
  appMode: null,
  notice: null,
  loading: false,
  loadMs: null,
  focusNonce: 0,
  querySeed: initialTab.url,

  hydrate: () => {
    if (get().hydrated) return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as Partial<BrowserState>;
        const tabs = (Array.isArray(data.tabs) && data.tabs.length > 0 ? data.tabs : [initialTab]).map(normalizeTab);
        const activeId = tabs.some((tab) => tab.id === data.activeId) ? data.activeId! : tabs[0].id;
        const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
        set({
          ...data,
          tabs,
          activeId,
          stacks: data.stacks ?? { [active.id]: { entries: [active.url], index: 0 } },
          bookmarks: data.bookmarks ?? DEFAULT_BOOKMARKS,
          history: data.history ?? [],
          downloads: (data.downloads ?? []).map((item) =>
            item.status === "active" ? { ...item, status: "paused" as const } : item,
          ),
          proxy: {
            enabled: false,
            scheme: "socks5",
            host: "",
            port: "1080",
            user: "",
            ...data.proxy,
            password: "",
          },
          tunnels: Array.isArray(data.tunnels) ? data.tunnels.flatMap(normalizeTunnel) : [],
          activeTunnelId: data.activeTunnelId ?? null,
          messages: data.messages ?? get().messages,
          closedTabs: data.closedTabs ?? [],
          customRules: data.customRules ?? [],
          disabledCategories: data.disabledCategories ?? [],
          allowHosts: data.allowHosts ?? [],
          logs: {},
          loadTimes: {},
          querySeed: active.url,
          hydrated: true,
          loading: false,
        });
        beginLoad(active.id, resolveUrl(active.url));
        return;
      }
    } catch {
      /* sesión dañada: se sigue con el estado limpio */
    }
    set({ hydrated: true });
    bootLoad();
  },

  go: (input, mode = "push") => {
    const state = get();
    const next = applyNavigation(state, input, mode);
    const tabId = state.activeId;
    set({ ...next, menuOpen: false });
    beginLoad(tabId, resolveUrl(String(next.querySeed)));
  },

  back: () => {
    const state = get();
    const stack = stackOf(state.stacks, state.activeId, state.querySeed);
    if (stack.index <= 0) return;
    const index = stack.index - 1;
    const url = stack.entries[index];
    const resolved = resolveUrl(url);
    set({
      stacks: { ...state.stacks, [state.activeId]: { ...stack, index } },
      tabs: state.tabs.map((tab) =>
        tab.id === state.activeId ? { ...tab, url: resolved.url, title: resolved.title } : tab,
      ),
      loading: true,
      querySeed: resolved.url,
    });
    beginLoad(state.activeId, resolved);
  },

  forward: () => {
    const state = get();
    const stack = stackOf(state.stacks, state.activeId, state.querySeed);
    if (stack.index >= stack.entries.length - 1) return;
    const index = stack.index + 1;
    const url = stack.entries[index];
    const resolved = resolveUrl(url);
    set({
      stacks: { ...state.stacks, [state.activeId]: { ...stack, index } },
      tabs: state.tabs.map((tab) =>
        tab.id === state.activeId ? { ...tab, url: resolved.url, title: resolved.title } : tab,
      ),
      loading: true,
      querySeed: resolved.url,
    });
    beginLoad(state.activeId, resolved);
  },

  reload: () => {
    const state = get();
    const tab = state.tabs.find((item) => item.id === state.activeId);
    if (!tab) return;
    const resolved = resolveUrl(tab.url);
    set({ loading: true, loadMs: null, requestLog: [] });
    beginLoad(tab.id, resolved);
  },

  newTab: (url) => {
    const target = url ?? get().home;
    const resolved = resolveUrl(target);
    const id = uid("tab");
    const tab: Tab = { id, url: resolved.url, title: resolved.title, pinned: false, blocked: 0 };
    set((state) => ({
      tabs: [...state.tabs, tab],
      activeId: id,
      stacks: { ...state.stacks, [id]: { entries: [resolved.url], index: 0 } },
      querySeed: resolved.url,
      loading: true,
      menuOpen: false,
    }));
    beginLoad(id, resolved);
  },

  closeTab: (id) => {
    const state = get();
    const victim = state.tabs.find((tab) => tab.id === id);
    if (!victim) return;
    const stack = stackOf(state.stacks, id, victim.url);
    const closedTabs = [
      { url: victim.url, title: victim.title, pinned: victim.pinned, entries: stack.entries, index: stack.index },
      ...state.closedTabs,
    ].slice(0, 12);
    if (state.tabs.length === 1) {
      set({ closedTabs });
      get().go(state.home, "replace");
      return;
    }
    const index = state.tabs.findIndex((tab) => tab.id === id);
    const tabs = state.tabs.filter((tab) => tab.id !== id);
    const stacks = { ...state.stacks };
    delete stacks[id];
    const logs = { ...state.logs };
    delete logs[id];
    const activeId = state.activeId === id ? tabs[Math.max(0, index - 1)].id : state.activeId;
    const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
    const cached = logs[active.id];
    set({
      tabs,
      stacks,
      logs,
      closedTabs,
      activeId: active.id,
      querySeed: active.url,
      loading: !cached,
      requestLog: cached ?? [],
      loadMs: state.loadTimes[active.id] ?? null,
      menuOpen: false,
    });
    if (!cached) beginLoad(active.id, resolveUrl(active.url));
  },

  selectTab: (id) => {
    const state = get();
    const tab = state.tabs.find((item) => item.id === id);
    if (!tab || tab.id === state.activeId) {
      set({ menuOpen: false });
      return;
    }
    const cached = state.logs[id];
    if (cached) {
      set({
        activeId: id,
        querySeed: tab.url,
        loading: false,
        loadMs: state.loadTimes[id] ?? null,
        requestLog: cached,
        menuOpen: false,
      });
      return;
    }
    const resolved = resolveUrl(tab.url);
    set({ activeId: id, querySeed: resolved.url, loading: true, requestLog: [], menuOpen: false });
    beginLoad(id, resolved);
  },

  pinTab: (id) =>
    set((state) => {
      const tabs = state.tabs.map((tab) => (tab.id === id ? { ...tab, pinned: !tab.pinned } : tab));
      const pinned = tabs.filter((tab) => tab.pinned);
      const rest = tabs.filter((tab) => !tab.pinned);
      const next = tabs.find((tab) => tab.id === id);
      return { tabs: [...pinned, ...rest], notice: next?.pinned ? "Pestaña fijada" : "Pestaña suelta" };
    }),

  duplicateTab: (id) => {
    const state = get();
    const source = state.tabs.find((tab) => tab.id === id);
    if (!source) return;
    const copyId = uid("tab");
    const copy: Tab = { ...source, id: copyId, pinned: false };
    const index = state.tabs.findIndex((tab) => tab.id === id);
    const inserted = [...state.tabs.slice(0, index + 1), copy, ...state.tabs.slice(index + 1)];
    const tabs = [...inserted.filter((tab) => tab.pinned), ...inserted.filter((tab) => !tab.pinned)];
    const stack = stackOf(state.stacks, id, source.url);
    const cached = state.logs[id];
    set({
      tabs,
      activeId: copyId,
      stacks: { ...state.stacks, [copyId]: { entries: [...stack.entries], index: stack.index } },
      logs: cached ? { ...state.logs, [copyId]: cached } : state.logs,
      loadTimes: state.loadTimes[id] ? { ...state.loadTimes, [copyId]: state.loadTimes[id] } : state.loadTimes,
      querySeed: copy.url,
      requestLog: cached ?? state.requestLog,
      loading: false,
      loadMs: state.loadTimes[id] ?? state.loadMs,
      menuOpen: false,
      notice: "Pestaña duplicada",
    });
  },

  moveTab: (fromId, beforeId) =>
    set((state) => {
      if (fromId === beforeId) return {};
      const from = state.tabs.findIndex((tab) => tab.id === fromId);
      const target = state.tabs.find((tab) => tab.id === beforeId);
      const moving = state.tabs[from];
      if (!moving || !target || from < 0 || Boolean(moving.pinned) !== Boolean(target.pinned)) return {};
      const tabs = state.tabs.filter((tab) => tab.id !== fromId);
      const dest = tabs.findIndex((tab) => tab.id === beforeId);
      tabs.splice(dest, 0, moving);
      return { tabs };
    }),

  closeOthers: (id) => {
    const state = get();
    const keep = state.tabs.filter((tab) => tab.id === id || tab.pinned);
    if (keep.length === state.tabs.length) return;
    const dropped = state.tabs.filter((tab) => !keep.some((item) => item.id === tab.id));
    const closedTabs = [
      ...dropped.map((tab) => {
        const stack = stackOf(state.stacks, tab.id, tab.url);
        return { url: tab.url, title: tab.title, pinned: false, entries: stack.entries, index: stack.index };
      }),
      ...state.closedTabs,
    ].slice(0, 12);
    const stacks = Object.fromEntries(keep.map((tab) => [tab.id, stackOf(state.stacks, tab.id, tab.url)]));
    const active = keep.find((tab) => tab.id === state.activeId) ?? keep.find((tab) => tab.id === id) ?? keep[0];
    const cached = state.logs[active.id];
    set({
      tabs: keep,
      stacks,
      closedTabs,
      activeId: active.id,
      querySeed: active.url,
      loading: !cached,
      requestLog: cached ?? [],
      loadMs: state.loadTimes[active.id] ?? null,
      notice: "Cerradas las demás pestañas",
    });
    if (!cached) beginLoad(active.id, resolveUrl(active.url));
  },

  closeToRight: (id) => {
    const state = get();
    const index = state.tabs.findIndex((tab) => tab.id === id);
    if (index < 0) return;
    const keep = state.tabs.filter((tab, at) => at <= index || tab.pinned);
    if (keep.length === state.tabs.length) return;
    const dropped = state.tabs.filter((tab) => !keep.some((item) => item.id === tab.id));
    const closedTabs = [
      ...dropped.map((tab) => {
        const stack = stackOf(state.stacks, tab.id, tab.url);
        return { url: tab.url, title: tab.title, pinned: false, entries: stack.entries, index: stack.index };
      }),
      ...state.closedTabs,
    ].slice(0, 12);
    const stacks = Object.fromEntries(keep.map((tab) => [tab.id, stackOf(state.stacks, tab.id, tab.url)]));
    const activeStill = keep.some((tab) => tab.id === state.activeId);
    const active = activeStill ? keep.find((tab) => tab.id === state.activeId)! : keep[keep.length - 1];
    const cached = state.logs[active.id];
    set({
      tabs: keep,
      stacks,
      closedTabs,
      activeId: active.id,
      querySeed: active.url,
      loading: !cached && !activeStill,
      requestLog: cached ?? (activeStill ? state.requestLog : []),
      loadMs: state.loadTimes[active.id] ?? (activeStill ? state.loadMs : null),
    });
    if (!cached && !activeStill) beginLoad(active.id, resolveUrl(active.url));
  },

  reopenTab: () => {
    const state = get();
    const [item, ...rest] = state.closedTabs;
    if (!item) {
      set({ notice: "No hay pestañas para reabrir" });
      return;
    }
    const id = uid("tab");
    const resolved = resolveUrl(item.url);
    const tab: Tab = { id, url: resolved.url, title: item.title || resolved.title, pinned: false, blocked: 0 };
    const pinned = state.tabs.filter((entry) => entry.pinned);
    const open = state.tabs.filter((entry) => !entry.pinned);
    set({
      closedTabs: rest,
      tabs: [...pinned, ...open, tab],
      activeId: id,
      stacks: {
        ...state.stacks,
        [id]: { entries: item.entries.length ? item.entries : [resolved.url], index: Math.min(item.index, Math.max(0, item.entries.length - 1)) },
      },
      querySeed: resolved.url,
      loading: true,
      requestLog: [],
      menuOpen: false,
    });
    beginLoad(id, resolved);
  },

  toggleCategory: (category) => {
    set((state) => ({
      disabledCategories: state.disabledCategories.includes(category)
        ? state.disabledCategories.filter((item) => item !== category)
        : [...state.disabledCategories, category],
    }));
    get().reload();
  },

  addCustomRule: (pattern) => {
    const raw = pattern.trim();
    const looksLikePattern = /[|*^@]/.test(raw) || raw.includes("/");
    let clean = raw;
    let label = raw;
    if (!looksLikePattern) {
      label = raw.replace(/^https?:\/\//i, "").split("/")[0].replace(/:\d+$/, "").toLowerCase();
      if (!label.includes(".") || label.length < 3) {
        set({ notice: "Escribe un sitio, por ejemplo anuncios.ejemplo.com" });
        return;
      }
      clean = `||${label}^`;
    } else if (clean.length < 3 || clean.length > 180) {
      set({ notice: "Esa regla es demasiado corta o demasiado larga" });
      return;
    }
    const state = get();
    const known = [...RULES, ...state.customRules].some((rule) => rule.pattern === clean);
    if (known) {
      set({ notice: "Eso ya está bloqueado" });
      return;
    }
    set({
      customRules: [
        { id: uid("rule"), pattern: clean, note: looksLikePattern ? "Regla tuya" : label, category: "custom" },
        ...state.customRules,
      ],
      notice: looksLikePattern ? "Regla añadida" : `${label} queda bloqueado`,
    });
    get().reload();
  },

  removeCustomRule: (id) => {
    set((state) => ({ customRules: state.customRules.filter((rule) => rule.id !== id) }));
    get().reload();
  },

  toggleAllowHost: (host) => {
    if (!host) {
      set({ notice: "Esta página no es un sitio del catálogo" });
      return;
    }
    const has = get().allowHosts.includes(host);
    set((state) => ({
      allowHosts: has ? state.allowHosts.filter((item) => item !== host) : [...state.allowHosts, host],
      notice: has ? `Volví a filtrar ${host}` : `${host} queda permitido en esta sesión`,
    }));
    get().reload();
  },

  toggleBookmark: () => {
    const state = get();
    const tab = state.tabs.find((item) => item.id === state.activeId);
    if (!tab) return;
    const existing = state.bookmarks.find((item) => item.url === tab.url);
    if (existing) {
      set({
        bookmarks: state.bookmarks.filter((item) => item.id !== existing.id),
        notice: "Favorito quitado",
      });
      return;
    }
    set({
      bookmarks: [
        { id: uid("bm"), url: tab.url, title: tab.title, category: "General", at: Date.now() },
        ...state.bookmarks,
      ],
      notice: "Guardado en favoritos",
    });
  },

  removeBookmark: (id) => set((state) => ({ bookmarks: state.bookmarks.filter((item) => item.id !== id) })),

  toggleBlocker: () => {
    const state = get();
    const blockerOn = !state.blockerOn;
    const tab = state.tabs.find((item) => item.id === state.activeId);
    const resolved = resolveUrl(tab?.url ?? "navegador://inicio");
    const log = buildLog(resolved, rulesFor({ ...state, blockerOn }), blockerOn, state.allowHosts);
    const blocked = log.filter((item) => item.blocked).length;
    set({
      blockerOn,
      requestLog: log,
      logs: tab ? { ...state.logs, [tab.id]: log } : state.logs,
      tabs: state.tabs.map((item) => (item.id === tab?.id ? { ...item, blocked } : item)),
      blockedTotal: blockerOn ? state.blockedTotal + blocked : state.blockedTotal,
      notice: blockerOn ? "Bloqueador activo" : "Bloqueador en pausa",
    });
  },

  setTheme: (theme) => set({ theme }),
  setHome: (home) => set({ home }),

  setProxy: (patch) =>
    set((state) => {
      const proxy = { ...state.proxy, ...patch };
      const port = Number(proxy.port);
      const valid = proxy.host.trim().length > 0 && port >= 1 && port <= 65535;
      if (proxy.enabled && !valid) {
        return {
          proxy: { ...proxy, enabled: false },
          notice: "El proxy necesita un host y un puerto entre 1 y 65535",
        };
      }
      if (patch.enabled !== undefined) {
        return {
          proxy,
          notice: proxy.enabled ? `Proxy ${proxy.scheme} recordado para esta sesión` : "Proxy apagado",
        };
      }
      return { proxy };
    }),

  addTunnel: (input) => {
    const [tunnel] = normalizeTunnel({ ...input, id: uid("tun") });
    if (!tunnel) {
      set({ notice: "Hace falta un servidor y un puerto entre 1 y 65535" });
      return;
    }
    set((state) => ({
      tunnels: [tunnel, ...state.tunnels].slice(0, 20),
      notice: `${tunnel.name} quedó guardado`,
    }));
  },

  removeTunnel: (id) =>
    set((state) => {
      const current = state.tunnels.find((item) => item.id === id);
      const dropping = state.activeTunnelId === id;
      return {
        tunnels: state.tunnels.filter((item) => item.id !== id),
        activeTunnelId: dropping ? null : state.activeTunnelId,
        proxy: dropping ? { ...state.proxy, enabled: false } : state.proxy,
        notice: current ? `${current.name} eliminado` : "Túnel eliminado",
      };
    }),

  useTunnel: (id) =>
    set((state) => {
      if (!id || state.activeTunnelId === id) {
        return {
          activeTunnelId: null,
          proxy: { ...state.proxy, enabled: false },
          notice: "Túnel en pausa",
        };
      }
      const tunnel = state.tunnels.find((item) => item.id === id);
      if (!tunnel) return { notice: "Ese túnel ya no está" };
      const proxyScheme = tunnel.scheme === "http" || tunnel.scheme === "https" || tunnel.scheme === "socks5" ? tunnel.scheme : null;
      return {
        activeTunnelId: id,
        vpnNode: null,
        proxy: proxyScheme
          ? {
              enabled: true,
              scheme: proxyScheme,
              host: tunnel.host,
              port: tunnel.port,
              user: tunnel.user,
              password: "",
            }
          : { ...state.proxy, enabled: false },
        notice: proxyScheme
          ? `${tunnel.name} quedó apuntado. Esta página no conecta sola.`
          : `${tunnel.name} anotado. Ábrelo en su programa.`,
      };
    }),

  setVpn: (id) =>
    set((state) =>
      id
        ? {
            vpnNode: id,
            activeTunnelId: null,
            proxy: { ...state.proxy, enabled: false },
            notice: "Ciudad de ejemplo. No hay túnel real.",
          }
        : { vpnNode: null, notice: "Ejemplo apagado" },
    ),

  setMine: (on) => set({ mineSim: on }),

  toggleExtension: (id) => {
    set((state) => ({
      extensions: state.extensions.includes(id)
        ? state.extensions.filter((item) => item !== id)
        : [...state.extensions, id],
    }));
    get().reload();
  },

  installPwa: (id) =>
    set((state) => ({
      installed: state.installed.includes(id) ? state.installed : [...state.installed, id],
      appMode: id,
      notice: "Aplicación instalada en esta sesión",
    })),

  uninstallPwa: (id) =>
    set((state) => ({
      installed: state.installed.filter((item) => item !== id),
      appMode: state.appMode === id ? null : state.appMode,
    })),

  openApp: (id) => set({ appMode: id }),

  setNotes: (notes) => set({ notes }),

  addTask: (text) =>
    set((state) => ({
      tasks: [{ id: uid("task"), text, done: false }, ...state.tasks],
    })),

  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)),
    })),

  startDownload: (kind) => {
    const file = downloadBody(kind);
    const id = uid("dl");
    set((state) => ({
      downloads: [
        { id, name: file.filename, kind, progress: 0, status: "active", at: Date.now() },
        ...state.downloads,
      ],
      downloadsOpen: true,
    }));
    const tick = () => {
      const current = get().downloads.find((item) => item.id === id);
      if (!current || current.status !== "active") return;
      const progress = Math.min(100, current.progress + 12);
      if (progress >= 100) {
        window.clearInterval(timers.get(id));
        timers.delete(id);
        set((state) => ({
          downloads: state.downloads.map((item) =>
            item.id === id ? { ...item, progress: 100, status: "done" } : item,
          ),
        }));
        const blob = new Blob([downloadBody(kind).text], { type: "text/plain;charset=utf-8" });
        const href = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = href;
        link.download = file.filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(href);
        return;
      }
      set((state) => ({
        downloads: state.downloads.map((item) => (item.id === id ? { ...item, progress } : item)),
      }));
    };
    timers.set(id, window.setInterval(tick, 160));
  },

  setDownloadStatus: (id, status) => {
    const timer = timers.get(id);
    if (timer) {
      window.clearInterval(timer);
      timers.delete(id);
    }
    set((state) => ({
      downloads: state.downloads.map((item) => (item.id === id ? { ...item, status } : item)),
    }));
    if (status === "active") {
      const kind = get().downloads.find((item) => item.id === id)?.kind ?? "report";
      const tick = () => {
        const current = get().downloads.find((item) => item.id === id);
        if (!current || current.status !== "active") return;
        const progress = Math.min(100, current.progress + 12);
        if (progress >= 100) {
          window.clearInterval(timers.get(id));
          timers.delete(id);
          set((state) => ({
            downloads: state.downloads.map((item) =>
              item.id === id ? { ...item, progress: 100, status: "done" } : item,
            ),
          }));
          const file = downloadBody(kind);
          const blob = new Blob([file.text], { type: "text/plain;charset=utf-8" });
          const href = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = href;
          link.download = file.filename;
          document.body.appendChild(link);
          link.click();
          link.remove();
          URL.revokeObjectURL(href);
          return;
        }
        set((state) => ({
          downloads: state.downloads.map((item) => (item.id === id ? { ...item, progress } : item)),
        }));
      };
      timers.set(id, window.setInterval(tick, 160));
    }
  },

  ask: (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const state = get();
    const user: ChatMessage = { id: uid("msg"), role: "user", text: trimmed };
    const answer = localAnswer(trimmed, state);
    if (answer.bookmark) get().toggleBookmark();
    if (answer.blocker) get().toggleBlocker();
    const assistant: ChatMessage = { id: uid("msg"), role: "assistant", text: answer.text };
    set((current) => ({
      messages: [...current.messages, user, assistant].slice(-40),
      aiOpen: true,
    }));
  },

  setPanel: (panel, open) =>
    set((state) => {
      const key =
        panel === "ai"
          ? "aiOpen"
          : panel === "downloads"
            ? "downloadsOpen"
            : panel === "privacy"
              ? "privacyOpen"
              : panel === "xray"
                ? "xrayOpen"
                : "menuOpen";
      const next = open ?? !state[key];
      return {
        aiOpen: panel === "ai" ? next : false,
        downloadsOpen: panel === "downloads" ? next : false,
        privacyOpen: panel === "privacy" ? next : false,
        xrayOpen: panel === "xray" ? next : state.xrayOpen,
        menuOpen: panel === "menu" ? next : false,
      };
    }),

  clearNotice: () => set({ notice: null }),
  clearHistory: () => set({ history: [], notice: "Historial vacío" }),
  focusAddress: () => set((state) => ({ focusNonce: state.focusNonce + 1 })),

  exportSession: () => {
    const state = get();
    const blob = new Blob([JSON.stringify(persistable(state), null, 2)], {
      type: "application/json",
    });
    const href = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = href;
    link.download = `navegador-x-${VERSION}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(href);
    set({ notice: "Sesión exportada" });
  },
}));

function localAnswer(
  text: string,
  state: BrowserState,
): { text: string; bookmark?: boolean; blocker?: boolean } {
  const q = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const tab = state.tabs.find((item) => item.id === state.activeId);
  const resolved = resolveUrl(tab?.url ?? "");
  const blocked = state.requestLog.filter((item) => item.blocked);

  if (/(favorito|marcador)/.test(q) && /(anad|agreg|guarda|marca|pon)/.test(q)) {
    const already = state.bookmarks.some((item) => item.url === tab?.url);
    return {
      bookmark: true,
      text: already
        ? `Quité «${tab?.title ?? "esta página"}» de favoritos.`
        : `Guardé «${tab?.title ?? "esta página"}» en favoritos.`,
    };
  }
  if (/bloqueador/.test(q) && /(pausa|apaga|desactiva|activa|enciende)/.test(q)) {
    return {
      blocker: true,
      text: state.blockerOn
        ? "Pausé el bloqueador. La próxima vista mostrará los huecos de anuncio del catálogo."
        : "Activé el bloqueador. Recarga el laboratorio para ver la bitácora.",
    };
  }
  if (/resum/.test(q)) {
    if (resolved.kind === "site") {
      return {
        text: `${resolved.article.title}. ${resolved.article.standfirst} ${resolved.article.paragraphs[0]}`,
      };
    }
    return {
      text: `Estás en ${resolved.title} (${resolved.url}). ${
        resolved.kind === "page"
          ? "Es una página del runtime, no un sitio externo."
          : "No hay un artículo del catálogo que resumir."
      }`,
    };
  }
  if (/bloque|anuncio|tracker|rastrea/.test(q)) {
    return {
      text: state.blockerOn
        ? `Bloqueador activo. En esta carga cancelé ${blocked.length} solicitud${blocked.length === 1 ? "" : "es"}. En la sesión van ${state.blockedTotal}.`
        : "El bloqueador está en pausa. Actívalo en la barra o pídeme que lo encienda.",
    };
  }
  if (/proxy/.test(q)) {
    return {
      text: state.proxy.enabled
        ? `Hay un perfil ${state.proxy.scheme} hacia ${state.proxy.host}:${state.proxy.port}. En esta edición web solo se recuerda: no reescribe el tráfico.`
        : "No hay proxy activo. Puedes guardar un perfil SOCKS o HTTP en Ajustes.",
    };
  }
  if (/vpn|miner/.test(q)) {
    return {
      text: "VPN X y Minería son demostraciones de interfaz, igual que en el escritorio. No abren un túnel ni usan la CPU para hashes.",
    };
  }
  if (/version|autor|licencia|quien/.test(q)) {
    return {
      text: `Navegador X ${VERSION}, MIT, ${"cryptojacxas-ship-it"}. Esta es la edición web del Runtime OS.`,
    };
  }
  return {
    text: `Puedo resumir «${tab?.title ?? "la página"}», guardar el favorito o contarte los bloqueos. Prueba también navegador://bloqueador, el laboratorio en lab.trackers o el directorio pwa.directory.`,
  };
}

if (typeof window !== "undefined") {
  useBrowser.subscribe((state) => {
    if (!state.hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable(state)));
  });
}

export function activeTab(state: BrowserState): Tab {
  return state.tabs.find((tab) => tab.id === state.activeId) ?? state.tabs[0];
}

export function navFlags(state: BrowserState): { canBack: boolean; canForward: boolean } {
  const tab = activeTab(state);
  const stack = state.stacks[tab.id];
  if (!stack) return { canBack: false, canForward: false };
  return { canBack: stack.index > 0, canForward: stack.index < stack.entries.length - 1 };
}
