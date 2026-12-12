import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  Compass,
  Copy,
  Cpu,
  Download,
  History,
  Info,
  LayoutDashboard,
  Lock,
  Menu,
  Moon,
  Pickaxe,
  Pin,
  Plus,
  RotateCw,
  Scan,
  Settings,
  Shield,
  Sparkles,
  Star,
  Store,
  Sun,
  X,
} from "lucide-react";
import { SPEED_DIAL, resolveUrl, searchCatalog } from "@/lib/navegador/data";
import { activeTab, useBrowser } from "@/lib/navegador/store";
import { ChatThread, StandaloneApp, Viewport, xrayLines } from "@/components/navegador/views";

const NAV: { label: string; url: string; icon: typeof Compass }[] = [
  { label: "Dashboard", url: "navegador://dashboard", icon: LayoutDashboard },
  { label: "Navegar", url: "navegador://inicio", icon: Compass },
  { label: "Runtime OS", url: "runtime://kernel", icon: Cpu },
  { label: "Mercado", url: "navegador://mercado", icon: Store },
  { label: "VPN X", url: "navegador://vpn", icon: Shield },
  { label: "Bloqueador", url: "navegador://bloqueador", icon: Ban },
  { label: "Minería", url: "navegador://mineria", icon: Pickaxe },
  { label: "IA X", url: "navegador://ia", icon: Sparkles },
  { label: "Favoritos", url: "navegador://favoritos", icon: Star },
];

export function BrowserShell() {
  const hydrate = useBrowser((state) => state.hydrate);
  const theme = useBrowser((state) => state.theme);
  const appMode = useBrowser((state) => state.appMode);
  const notice = useBrowser((state) => state.notice);
  const clearNotice = useBrowser((state) => state.clearNotice);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (!notice) return;
    const id = window.setTimeout(clearNotice, 2800);
    return () => window.clearTimeout(id);
  }, [notice, clearNotice]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const state = useBrowser.getState();
      const meta = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();
      if (meta && key === "t" && event.shiftKey) {
        event.preventDefault();
        state.reopenTab();
      } else if (meta && key === "t") {
        event.preventDefault();
        state.newTab();
      } else if (meta && key === "w") {
        event.preventDefault();
        state.closeTab(state.activeId);
      } else if (meta && event.key === "Tab") {
        event.preventDefault();
        const index = state.tabs.findIndex((tab) => tab.id === state.activeId);
        const next = event.shiftKey
          ? (index - 1 + state.tabs.length) % state.tabs.length
          : (index + 1) % state.tabs.length;
        state.selectTab(state.tabs[next].id);
      } else if (meta && /^[1-9]$/.test(key)) {
        event.preventDefault();
        const n = Number(key);
        const target = n === 9 ? state.tabs[state.tabs.length - 1] : state.tabs[n - 1];
        if (target) state.selectTab(target.id);
      } else if (meta && key === "l") {
        event.preventDefault();
        state.focusAddress();
      } else if (meta && key === "d") {
        event.preventDefault();
        state.toggleBookmark();
      } else if (event.altKey && event.key === "ArrowLeft") {
        event.preventDefault();
        state.back();
      } else if (event.altKey && event.key === "ArrowRight") {
        event.preventDefault();
        state.forward();
      } else if (event.key === "Escape") {
        state.setPanel("ai", false);
        state.setPanel("menu", false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (appMode) return <StandaloneApp />;

  return (
    <div className="nx-room relative flex h-dvh flex-col overflow-hidden bg-canvas text-fg">
      <div className="nx-blob nx-blob-a" aria-hidden />
      <div className="nx-blob nx-blob-b" aria-hidden />
      <TitleBar />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <TabStrip />
          <Toolbar />
          <div className="relative min-h-0 flex-1">
            <Viewport />
            <XRay />
            <SlidePanel />
          </div>
          <StatusBar />
        </div>
      </div>
      {notice ? (
        <p className="pointer-events-none fixed bottom-16 left-1/2 z-50 max-w-sm -translate-x-1/2 rounded-control border border-line bg-card px-4 py-2 text-center text-sm shadow-lg" role="status">
          {notice}
        </p>
      ) : null}
      <MobileMenu />
    </div>
  );
}

function Whisper() {
  const lines = [
    "el cielo de esta pestaña está raro",
    "alguien dejó la luz magenta",
    "no es Chrome. se nota",
    "hoy el filtro tiene opiniones",
  ];
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setIndex((current) => (current + 1) % lines.length), 6000);
    return () => window.clearInterval(id);
  }, [lines.length]);
  return <p className="ml-auto hidden max-w-64 truncate text-xs text-muted sm:block">{lines[index]}</p>;
}

function TitleBar() {
  const setPanel = useBrowser((state) => state.setPanel);
  return (
    <header className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-2 sm:px-3">
      <button type="button" className="grid size-11 place-items-center rounded-control md:hidden" onClick={() => setPanel("menu")} aria-label="Abrir menú">
        <Menu className="size-5" />
      </button>
      <div className="flex items-center gap-2">
        <span className="nx-mark grid size-7 place-items-center rounded-md grad-fill text-sm font-bold text-on-grad" aria-hidden>
          X
        </span>
        <p className="text-sm font-semibold tracking-tight">
          Navegador <span className="grad-text">X</span>
        </p>
      </div>
      <Whisper />
    </header>
  );
}

function Sidebar() {
  const url = useBrowser((state) => activeTab(state).url);
  const go = useBrowser((state) => state.go);
  const setPanel = useBrowser((state) => state.setPanel);
  return (
    <nav className="hidden w-52 shrink-0 flex-col gap-1 border-r border-line p-2 md:flex" aria-label="Secciones">
      {NAV.map((item) => {
        const Icon = item.icon;
        const on = url === item.url || (item.url === "navegador://inicio" && url.startsWith("navegador://buscar"));
        return (
          <button
            key={item.url}
            type="button"
            onClick={() => go(item.url)}
            className={`flex h-11 items-center gap-3 rounded-control px-3 text-left text-sm ${on ? "bg-card text-fg" : "text-muted hover:bg-elev hover:text-fg"}`}
          >
            <Icon className="size-4 shrink-0" aria-hidden />
            {item.label}
          </button>
        );
      })}
      <div className="mt-auto flex flex-col gap-1 border-t border-line pt-2">
        <SideLink icon={History} label="Historial" onClick={() => go("navegador://historial")} />
        <SideLink icon={Download} label="Descargas" onClick={() => setPanel("downloads")} />
        <SideLink icon={Lock} label="Privacy Shield" onClick={() => setPanel("privacy")} />
        <SideLink icon={Settings} label="Ajustes" onClick={() => go("navegador://ajustes")} />
        <SideLink icon={Info} label="Titularidad" onClick={() => go("navegador://acerca")} />
      </div>
    </nav>
  );
}

function SideLink({
  icon: Icon,
  label,
  onClick,
}: {
  icon: typeof History;
  label: string;
  onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick} className="flex h-11 items-center gap-3 rounded-control px-3 text-left text-sm text-muted hover:bg-elev hover:text-fg">
      <Icon className="size-4" aria-hidden />
      {label}
    </button>
  );
}

function TabStrip() {
  const tabs = useBrowser((state) => state.tabs);
  const activeId = useBrowser((state) => state.activeId);
  const closed = useBrowser((state) => state.closedTabs.length);
  const select = useBrowser((state) => state.selectTab);
  const close = useBrowser((state) => state.closeTab);
  const newer = useBrowser((state) => state.newTab);
  const pin = useBrowser((state) => state.pinTab);
  const duplicate = useBrowser((state) => state.duplicateTab);
  const move = useBrowser((state) => state.moveTab);
  const closeOthers = useBrowser((state) => state.closeOthers);
  const closeRight = useBrowser((state) => state.closeToRight);
  const reopen = useBrowser((state) => state.reopenTab);
  const [menu, setMenu] = useState<{ id: string; x: number; y: number } | null>(null);
  const [listOpen, setListOpen] = useState(false);

  return (
    <div className="relative">
    <div
      className="flex items-end gap-1 overflow-x-auto border-b border-line px-2 pt-2 nx-scroll"
      onDoubleClick={(event) => {
        if (event.target === event.currentTarget) newer();
      }}
    >
      {tabs.map((tab) => {
        const on = tab.id === activeId;
        return (
          <div
            key={tab.id}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData("text/plain", tab.id);
              event.dataTransfer.effectAllowed = "move";
            }}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              move(event.dataTransfer.getData("text/plain"), tab.id);
            }}
            onContextMenu={(event) => {
              event.preventDefault();
              setListOpen(false);
              setMenu({ id: tab.id, x: event.clientX, y: event.clientY });
            }}
            onAuxClick={(event) => {
              if (event.button === 1) close(tab.id);
            }}
            className={`flex h-11 items-center rounded-t-control border border-b-0 ${tab.pinned ? "max-w-36 min-w-12" : "max-w-52 min-w-28"} ${on ? "border-line bg-card" : "border-transparent"}`}
          >
            <button
              type="button"
              onClick={() => select(tab.id)}
              className="flex min-w-0 flex-1 items-center gap-1 truncate px-2 text-left text-xs font-medium"
              title={tab.title}
            >
              {tab.pinned ? <Pin className="size-3 shrink-0 text-cyan" aria-hidden /> : null}
              <span className="truncate">{tab.pinned ? tab.title.slice(0, 8) : tab.title}</span>
              {tab.blocked > 0 ? (
                <span className="shrink-0 font-mono text-magenta">{tab.blocked}</span>
              ) : null}
            </button>
            {tab.pinned ? null : (
              <button type="button" onClick={() => close(tab.id)} className="grid size-9 place-items-center rounded-control" aria-label={`Cerrar ${tab.title}`}>
                <X className="size-3.5" />
              </button>
            )}
          </div>
        );
      })}
      <button type="button" onClick={() => newer()} className="mb-1 grid size-11 shrink-0 place-items-center rounded-control" aria-label="Nueva pestaña">
        <Plus className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => {
          setMenu(null);
          setListOpen((open) => !open);
        }}
        className="mb-1 grid size-11 shrink-0 place-items-center rounded-control"
        aria-label="Acciones de pestañas"
        aria-expanded={listOpen}
      >
        <Menu className="size-4" />
      </button>
    </div>
      {listOpen ? (
        <div className="absolute top-full right-2 z-40 w-72 rounded-card border border-line bg-card p-2 shadow-lg">
          <TabActions
            tabs={tabs}
            activeId={activeId}
            closed={closed}
            onSelect={(id) => {
              select(id);
              setListOpen(false);
            }}
            onPin={(id) => pin(id)}
            onDuplicate={(id) => {
              duplicate(id);
              setListOpen(false);
            }}
            onClose={(id) => close(id)}
            onOthers={() => {
              closeOthers(activeId);
              setListOpen(false);
            }}
            onRight={() => {
              closeRight(activeId);
              setListOpen(false);
            }}
            onReopen={() => {
              reopen();
              setListOpen(false);
            }}
          />
        </div>
      ) : null}
      {menu ? (
        <button
          type="button"
          className="fixed inset-0 z-40 cursor-default"
          aria-label="Cerrar menú de pestaña"
          onClick={() => setMenu(null)}
        />
      ) : null}
      {menu ? (
        <div
          className="fixed z-50 w-56 rounded-card border border-line bg-card p-1 shadow-lg"
          style={{ left: Math.min(menu.x, window.innerWidth - 240), top: Math.min(menu.y, window.innerHeight - 280) }}
        >
          <MenuButton label="Fijar o soltar" onClick={() => { pin(menu.id); setMenu(null); }} />
          <MenuButton label="Duplicar" onClick={() => { duplicate(menu.id); setMenu(null); }} />
          <MenuButton label="Cerrar" onClick={() => { close(menu.id); setMenu(null); }} />
          <MenuButton label="Cerrar las demás" onClick={() => { closeOthers(menu.id); setMenu(null); }} />
          <MenuButton label="Cerrar a la derecha" onClick={() => { closeRight(menu.id); setMenu(null); }} />
          <MenuButton label="Reabrir la última" onClick={() => { reopen(); setMenu(null); }} />
        </div>
      ) : null}
    </div>
  );
}

function MenuButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex h-11 w-full items-center rounded-control px-3 text-left text-sm hover:bg-elev">
      {label}
    </button>
  );
}

function TabActions({
  tabs,
  activeId,
  closed,
  onSelect,
  onPin,
  onDuplicate,
  onClose,
  onOthers,
  onRight,
  onReopen,
}: {
  tabs: { id: string; title: string; pinned: boolean; blocked: number }[];
  activeId: string;
  closed: number;
  onSelect: (id: string) => void;
  onPin: (id: string) => void;
  onDuplicate: (id: string) => void;
  onClose: (id: string) => void;
  onOthers: () => void;
  onRight: () => void;
  onReopen: () => void;
}) {
  return (
    <div className="flex max-h-80 flex-col gap-1 overflow-auto nx-scroll">
      {tabs.map((tab) => (
        <div key={tab.id} className={`flex items-center gap-1 rounded-control px-1 ${tab.id === activeId ? "bg-elev" : ""}`}>
          <button type="button" onClick={() => onSelect(tab.id)} className="min-w-0 flex-1 truncate px-2 py-2 text-left text-sm">
            {tab.pinned ? "● " : ""}
            {tab.title}
            {tab.blocked > 0 ? ` · ${tab.blocked}` : ""}
          </button>
          <button type="button" onClick={() => onPin(tab.id)} className="grid size-10 place-items-center" aria-label={tab.pinned ? "Soltar" : "Fijar"}>
            <Pin className="size-3.5" />
          </button>
          <button type="button" onClick={() => onDuplicate(tab.id)} className="grid size-10 place-items-center" aria-label="Duplicar">
            <Copy className="size-3.5" />
          </button>
          <button type="button" onClick={() => onClose(tab.id)} className="grid size-10 place-items-center" aria-label="Cerrar">
            <X className="size-3.5" />
          </button>
        </div>
      ))}
      <MenuButton label="Cerrar las demás" onClick={onOthers} />
      <MenuButton label="Cerrar a la derecha" onClick={onRight} />
      <MenuButton label={closed > 0 ? `Reabrir (${closed})` : "Reabrir la última"} onClick={onReopen} />
    </div>
  );
}

function Toolbar() {
  const back = useBrowser((state) => state.back);
  const forward = useBrowser((state) => state.forward);
  const reload = useBrowser((state) => state.reload);
  const activeId = useBrowser((state) => state.activeId);
  const stack = useBrowser((state) => state.stacks[activeId]);
  const canBack = !!stack && stack.index > 0;
  const canForward = !!stack && stack.index < stack.entries.length - 1;
  const loading = useBrowser((state) => state.loading);
  const tabUrl = useBrowser((state) => activeTab(state).url);
  const bookmarked = useBrowser((state) => state.bookmarks.some((item) => item.url === tabUrl));
  const toggleBookmark = useBrowser((state) => state.toggleBookmark);
  const blockerOn = useBrowser((state) => state.blockerOn);
  const toggleBlocker = useBrowser((state) => state.toggleBlocker);
  const setPanel = useBrowser((state) => state.setPanel);
  const aiOpen = useBrowser((state) => state.aiOpen);
  const theme = useBrowser((state) => state.theme);
  const setTheme = useBrowser((state) => state.setTheme);
  const loadMs = useBrowser((state) => state.loadMs);
  const proxy = useBrowser((state) => state.proxy);

  return (
    <div className="flex items-center gap-1 border-b border-line px-2 py-1">
      <IconButton label="Atrás" onClick={back} disabled={!canBack}>
        <ArrowLeft className="size-4" />
      </IconButton>
      <IconButton label="Adelante" onClick={forward} disabled={!canForward}>
        <ArrowRight className="size-4" />
      </IconButton>
      <IconButton label="Recargar" onClick={reload}>
        <RotateCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
      </IconButton>
      <AddressBar />
      <IconButton label={bookmarked ? "Quitar favorito" : "Guardar favorito"} onClick={toggleBookmark}>
        <Star className={`size-4 ${bookmarked ? "fill-magenta text-magenta" : ""}`} />
      </IconButton>
      <IconButton label={blockerOn ? "Pausar bloqueador" : "Activar bloqueador"} onClick={toggleBlocker}>
        <Ban className={`size-4 ${blockerOn ? "text-magenta" : "text-muted"}`} />
      </IconButton>
      <IconButton label="IA X" onClick={() => setPanel("ai")} >
        <Sparkles className={`size-4 ${aiOpen ? "text-cyan" : ""}`} />
      </IconButton>
      <div className="hidden items-center gap-1 lg:flex">
        <IconButton label={theme === "dark" ? "Light Aura" : "Dark Space"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </IconButton>
        <IconButton label="X-Ray" onClick={() => setPanel("xray")}>
          <Scan className="size-4" />
        </IconButton>
        <IconButton label="Descargas" onClick={() => setPanel("downloads")}>
          <Download className="size-4" />
        </IconButton>
        <IconButton label="Privacy Shield" onClick={() => setPanel("privacy")}>
          <Lock className="size-4" />
        </IconButton>
      </div>
      {proxy.enabled ? (
        <span className="hidden rounded-control border border-cyan px-2 py-1 font-mono text-xs text-cyan xl:inline">
          {proxy.scheme}
        </span>
      ) : null}
      <span className="hidden font-mono text-xs text-muted xl:inline">{loadMs ? `${loadMs} ms` : ""}</span>
    </div>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-11 shrink-0 place-items-center rounded-control text-fg disabled:opacity-35"
    >
      {children}
    </button>
  );
}

function AddressBar() {
  const tab = useBrowser(activeTab);
  const go = useBrowser((state) => state.go);
  const focusNonce = useBrowser((state) => state.focusNonce);
  const bookmarks = useBrowser((state) => state.bookmarks);
  const history = useBrowser((state) => state.history);
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const value = draft ?? tab.url;

  useEffect(() => {
    if (focusNonce === 0) return;
    inputRef.current?.focus();
    inputRef.current?.select();
  }, [focusNonce]);

  const suggestions = useMemo(() => {
    const q = (draft ?? "").trim();
    if (!q) return SPEED_DIAL.map((item) => ({ title: item.label, url: item.url, blurb: item.hint }));
    const local = [
      ...bookmarks.map((item) => ({ title: item.title, url: item.url, blurb: "Favorito" })),
      ...history.map((item) => ({ title: item.title, url: item.url, blurb: "Historial" })),
    ];
    const catalog = searchCatalog(q).map((hit) => ({ title: hit.title, url: hit.url, blurb: hit.kicker }));
    const merged = [...local, ...catalog].filter((item, index, all) => all.findIndex((other) => other.url === item.url) === index);
    return merged.filter((item) => `${item.title} ${item.url}`.toLowerCase().includes(q.toLowerCase())).slice(0, 7);
  }, [draft, bookmarks, history]);

  return (
    <form
      className="relative min-w-0 flex-1"
      onSubmit={(event) => {
        event.preventDefault();
        go(value);
        setDraft(null);
        setOpen(false);
        inputRef.current?.blur();
      }}
    >
      <label className="sr-only" htmlFor="address">
        Dirección
      </label>
      <input
        id="address"
        ref={inputRef}
        value={value}
        spellCheck={false}
        onChange={(event) => {
          setDraft(event.target.value);
          setOpen(true);
        }}
        onFocus={(event) => {
          setDraft(tab.url);
          setOpen(true);
          event.currentTarget.select();
        }}
        onBlur={() => {
          window.setTimeout(() => {
            setDraft(null);
            setOpen(false);
          }, 160);
        }}
        className="h-11 w-full rounded-control border border-line bg-elev pr-11 pl-3 font-mono text-xs outline-none sm:text-sm"
      />
      <button
        type="button"
        className="absolute top-0 right-0 grid size-11 place-items-center"
        aria-label="Copiar la dirección"
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => {
          void navigator.clipboard?.writeText(tab.url);
          useBrowser.setState({ notice: "Dirección copiada" });
        }}
      >
        <Copy className="size-4 text-muted" />
      </button>
      {open && suggestions.length > 0 ? (
        <ul className="absolute top-12 right-0 left-0 z-30 overflow-hidden rounded-control border border-line bg-card shadow-lg">
          {suggestions.map((item) => (
            <li key={item.url}>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  go(item.url);
                  setDraft(null);
                  setOpen(false);
                }}
                className="flex w-full flex-col px-3 py-2 text-left hover:bg-elev"
              >
                <span className="text-sm">{item.title}</span>
                <span className="truncate font-mono text-xs text-muted">{item.url}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </form>
  );
}

function XRay() {
  const open = useBrowser((state) => state.xrayOpen);
  const url = useBrowser((state) => activeTab(state).url);
  const log = useBrowser((state) => state.requestLog);
  if (!open) return null;
  const lines = xrayLines(resolveUrl(url));
  return (
    <aside className="absolute top-3 right-3 z-20 w-[min(100%-1.5rem,20rem)] rounded-card border border-line bg-card/95 p-4 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">X-Ray</p>
        <button type="button" aria-label="Cerrar X-Ray" onClick={() => useBrowser.getState().setPanel("xray", false)} className="grid size-8 place-items-center">
          <X className="size-4" />
        </button>
      </div>
      <pre className="mt-3 overflow-auto font-mono text-xs leading-relaxed text-fg">{lines.join("\n")}</pre>
      <p className="mt-3 text-xs text-muted">
        {log.length} recursos · {log.filter((item) => item.blocked).length} cancelados
      </p>
    </aside>
  );
}

function SlidePanel() {
  const ai = useBrowser((state) => state.aiOpen);
  const downloads = useBrowser((state) => state.downloadsOpen);
  const privacy = useBrowser((state) => state.privacyOpen);
  if (!ai && !downloads && !privacy) return null;
  const title = ai ? "IA X" : downloads ? "Descargas" : "Privacy Shield";
  const close = () => useBrowser.getState().setPanel(ai ? "ai" : downloads ? "downloads" : "privacy", false);
  return (
    <aside className="absolute inset-y-0 right-0 z-30 flex w-full max-w-md flex-col border-l border-line bg-canvas shadow-2xl">
      <header className="flex h-12 items-center justify-between border-b border-line px-3">
        <p className="text-sm font-semibold">{title}</p>
        <button type="button" onClick={close} className="grid size-11 place-items-center" aria-label="Cerrar panel">
          <X className="size-4" />
        </button>
      </header>
      <div className="min-h-0 flex-1 overflow-auto p-4 nx-scroll">
        {ai ? <ChatThread inputId="ai-panel-input" /> : null}
        {downloads ? <DownloadsPanel /> : null}
        {privacy ? <PrivacyPanel /> : null}
      </div>
    </aside>
  );
}

function DownloadsPanel() {
  const items = useBrowser((state) => state.downloads);
  const setStatus = useBrowser((state) => state.setDownloadStatus);
  const start = useBrowser((state) => state.startDownload);
  return (
    <div className="flex flex-col gap-3">
      <button type="button" onClick={() => start("report")} className="h-11 rounded-control border border-line text-sm">
        Nueva descarga de informe
      </button>
      {items.length === 0 ? <p className="text-sm text-muted">No hay descargas en esta sesión.</p> : null}
      {items.map((item) => (
        <div key={item.id} className="rounded-card border border-line p-3">
          <p className="truncate text-sm font-medium">{item.name}</p>
          <p className="mt-1 text-xs text-muted">{item.status} · {item.progress}%</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-elev">
            <div className="grad-fill h-full" style={{ width: `${item.progress}%` }} />
          </div>
          <div className="mt-2 flex gap-2">
            {item.status === "active" ? (
              <button type="button" className="h-10 rounded-control px-3 text-xs" onClick={() => setStatus(item.id, "paused")}>
                Pausa
              </button>
            ) : null}
            {item.status === "paused" ? (
              <button type="button" className="h-10 rounded-control px-3 text-xs" onClick={() => setStatus(item.id, "active")}>
                Seguir
              </button>
            ) : null}
            {item.status !== "done" && item.status !== "canceled" ? (
              <button type="button" className="h-10 rounded-control px-3 text-xs" onClick={() => setStatus(item.id, "canceled")}>
                Cancelar
              </button>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

function PrivacyPanel() {
  const blockerOn = useBrowser((state) => state.blockerOn);
  const toggle = useBrowser((state) => state.toggleBlocker);
  const clear = useBrowser((state) => state.clearHistory);
  const go = useBrowser((state) => state.go);
  return (
    <div className="flex flex-col gap-3 text-sm leading-relaxed">
      <p>
        El escudo de esta edición web controla el bloqueador del catálogo y puede vaciar el historial local. No altera la huella del navegador anfitrión.
      </p>
      <button type="button" onClick={toggle} className="h-11 rounded-control border border-line">
        Bloqueador {blockerOn ? "activo" : "en pausa"}
      </button>
      <button type="button" onClick={clear} className="h-11 rounded-control border border-line">
        Vaciar historial
      </button>
      <button type="button" onClick={() => go("navegador://ajustes")} className="h-11 rounded-control border border-line">
        Abrir ajustes de proxy
      </button>
    </div>
  );
}

function StatusBar() {
  const blockerOn = useBrowser((state) => state.blockerOn);
  const total = useBrowser((state) => state.blockedTotal);
  const theme = useBrowser((state) => state.theme);
  const latency = useBrowser((state) => state.extensions.includes("latency"));
  const loadMs = useBrowser((state) => state.loadMs);
  const vpn = useBrowser((state) => state.vpnNode);
  const tunnelId = useBrowser((state) => state.activeTunnelId);
  const tunnels = useBrowser((state) => state.tunnels);
  const tunnel = tunnels.find((item) => item.id === tunnelId);
  return (
    <footer className="flex h-9 shrink-0 items-center gap-3 overflow-hidden border-t border-line px-3 font-mono text-xs text-muted">
      <span className="truncate">{blockerOn ? `bloqueador ${total}` : "bloqueador en pausa"}</span>
      <span className="hidden sm:inline">{theme === "dark" ? "Dark Space" : "Light Aura"}</span>
      {tunnel ? <span className="truncate">{tunnel.name}</span> : vpn ? <span>ejemplo</span> : null}
      {latency ? <span>{loadMs ? `${loadMs} ms` : "midiendo"}</span> : null}
      <span className="ml-auto hidden md:inline">habitación abierta</span>
    </footer>
  );
}

function MobileMenu() {
  const open = useBrowser((state) => state.menuOpen);
  const go = useBrowser((state) => state.go);
  const setPanel = useBrowser((state) => state.setPanel);
  if (!open) return null;
  const items: { label: string; run: () => void }[] = [
    ...NAV.map((item) => ({ label: item.label, run: () => go(item.url) })),
    { label: "Historial", run: () => go("navegador://historial") },
    { label: "Descargas", run: () => setPanel("downloads") },
    { label: "Privacy Shield", run: () => setPanel("privacy") },
    { label: "X-Ray", run: () => setPanel("xray", true) },
    { label: "Ajustes", run: () => go("navegador://ajustes") },
    { label: "Titularidad", run: () => go("navegador://acerca") },
  ];
  return (
    <div className="fixed inset-0 z-40 bg-canvas md:hidden">
      <div className="flex h-12 items-center justify-between border-b border-line px-3">
        <p className="text-sm font-semibold">Navegador X</p>
        <button type="button" aria-label="Cerrar menú" className="grid size-11 place-items-center" onClick={() => setPanel("menu", false)}>
          <X className="size-4" />
        </button>
      </div>
      <div className="grid gap-1 p-3">
        {items.map((item) => (
          <button key={item.label} type="button" onClick={item.run} className="h-12 rounded-control px-3 text-left text-base">
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
