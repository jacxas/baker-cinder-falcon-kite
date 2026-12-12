import { useEffect, useState, type ReactNode } from "react";
import {
  Ban,
  Check,
  Cpu,
  Download,
  Flame,
  Globe,
  Shield,
  Star,
  Trash2,
} from "lucide-react";
import {
  EXTENSIONS,
  MODULES,
  PWAS,
  CATEGORIES,
  SPEED_DIAL,
  VERSION,
  VPN_NODES,
  collectRules,
  explainAddress,
  isBlocked,
  resolveUrl,
  searchCatalog,
  type Article,
  type Resolved,
  type Site,
} from "@/lib/navegador/data";
import { activeTab, useBrowser } from "@/lib/navegador/store";

function Frame({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
      <header>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">{kicker}</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {lede ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{lede}</p> : null}
      </header>
      {children}
    </div>
  );
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-card border border-line bg-card p-4 ${className}`}>{children}</section>;
}

export function Viewport() {
  const url = useBrowser((state) => activeTab(state).url);
  const loading = useBrowser((state) => state.loading);
  const resolved = resolveUrl(url);

  return (
    <div className="relative h-full overflow-auto nx-scroll">
      <div
        className={`grad-fill h-0.5 origin-left transition-transform ${loading ? "scale-x-75" : "scale-x-0"}`}
        aria-hidden
      />
      {loading ? (
        <p className="px-4 pt-3 text-xs text-muted">Cargando {resolved.title}…</p>
      ) : null}
      <ResolvedView resolved={resolved} />
    </div>
  );
}

function ResolvedView({ resolved }: { resolved: Resolved }) {
  if (resolved.kind === "site") return <SiteView site={resolved.site} article={resolved.article} />;
  if (resolved.kind === "search") return <SearchView q={resolved.q} />;
  if (resolved.kind === "external") return <ExternalView url={resolved.url} />;
  if (resolved.kind === "missing") return <MissingView url={resolved.url} title={resolved.title} />;
  switch (resolved.page) {
    case "dashboard":
      return <Dashboard />;
    case "home":
      return <Home />;
    case "runtime":
      return <Runtime />;
    case "market":
      return <Market />;
    case "vpn":
      return <Vpn />;
    case "blocker":
      return <Blocker />;
    case "mine":
      return <Mine />;
    case "ai":
      return <AiPage />;
    case "bookmarks":
      return <Bookmarks />;
    case "history":
      return <HistoryPage />;
    case "settings":
      return <SettingsPage />;
    case "about":
      return <About />;
    default:
      return <MissingView url={resolved.url} title="Sin vista" />;
  }
}

function Dashboard() {
  const go = useBrowser((state) => state.go);
  const tabs = useBrowser((state) => state.tabs.length);
  const blocked = useBrowser((state) => state.blockedTotal);
  const bookmarks = useBrowser((state) => state.bookmarks.length);
  const downloads = useBrowser((state) => state.downloads.length);
  const historyAll = useBrowser((state) => state.history);
  const history = historyAll.slice(0, 5);
  const installed = useBrowser((state) => state.installed);
  const openApp = useBrowser((state) => state.openApp);
  const blockerOn = useBrowser((state) => state.blockerOn);
  const vpn = useBrowser((state) => state.vpnNode);
  const tunnels = useBrowser((state) => state.tunnels);
  const activeTunnelId = useBrowser((state) => state.activeTunnelId);
  const tunnelName = tunnels.find((item) => item.id === activeTunnelId)?.name;

  const stats = [
    { label: "Pestañas", value: String(tabs) },
    { label: "Canceladas", value: String(blocked) },
    { label: "Favoritos", value: String(bookmarks) },
    { label: "Descargas", value: String(downloads) },
  ];

  return (
    <Frame
      kicker="habitación"
      title="Estás aquí"
      lede="Esto abre páginas, guarda lo que te gusta y esconde anuncios. El resto es cielo."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <p className="text-xs tracking-widest text-muted uppercase">{stat.label}</p>
            <p className="mt-2 font-mono text-2xl font-semibold">{stat.value}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">Accesos</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {SPEED_DIAL.map((item) => (
              <button
                key={item.url}
                type="button"
                onClick={() => go(item.url)}
                className="flex items-center justify-between rounded-control border border-line bg-elev px-3 py-3 text-left hover:border-line-strong"
              >
                <span>
                  <span className="block text-sm font-medium">{item.label}</span>
                  <span className="block text-xs text-muted">{item.hint}</span>
                </span>
                <span className="font-mono text-xs text-cyan">ir</span>
              </button>
            ))}
          </div>
        </Card>
        <Card className="lg:col-span-2">
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">Sesión</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex justify-between gap-3">
              <span className="text-muted">Bloqueador</span>
              <span>{blockerOn ? "activo" : "en pausa"}</span>
            </li>
            <li className="flex justify-between gap-3">
              <span className="text-muted">VPN</span>
              <span>{tunnelName ?? (vpn ? VPN_NODES.find((node) => node.id === vpn)?.city : "sin túnel")}</span>
            </li>
            <li className="flex justify-between gap-3">
              <span className="text-muted">Versión</span>
              <span className="font-mono text-xs">{VERSION}</span>
            </li>
          </ul>
          {installed.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {installed.map((id) => {
                const app = PWAS.find((item) => item.id === id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => openApp(id)}
                    className="rounded-control border border-line px-3 py-2 text-xs font-medium"
                  >
                    {app?.name ?? id}
                  </button>
                );
              })}
            </div>
          ) : null}
        </Card>
      </div>
      <Card>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Actividad</p>
        {history.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Todavía no hay visitas en esta sesión.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {history.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => go(item.url)} className="flex w-full flex-col py-3 text-left">
                  <span className="text-sm font-medium">{item.title}</span>
                  <span className="truncate font-mono text-xs text-muted">{item.url}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </Frame>
  );
}

function Home() {
  const go = useBrowser((state) => state.go);
  const focus = useBrowser((state) => state.extensions.includes("focus"));
  const [q, setQ] = useState("");

  return (
    <Frame kicker="Navegar" title="¿A dónde?" lede="Busca en el catálogo o abre una dirección. Los esquemas navegador:// se quedan dentro.">
      <form
        className="flex flex-col gap-2 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          go(q);
        }}
      >
        <label className="sr-only" htmlFor="home-search">
          Buscar o escribir una dirección
        </label>
        <input
          id="home-search"
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="aurora.news, bloqueador, privacidad…"
          className="h-12 min-w-0 flex-1 rounded-control border border-line bg-elev px-4 font-mono text-sm outline-none"
        />
        <button type="submit" className="grad-fill h-12 rounded-control px-5 text-sm font-semibold text-on-grad">
          Abrir
        </button>
      </form>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SPEED_DIAL.map((item) => (
          <button
            key={item.url}
            type="button"
            onClick={() => go(item.url)}
            className="rounded-card border border-line bg-card p-4 text-left hover:border-line-strong"
          >
            <span className="grad-text font-mono text-xs">{item.hint}</span>
            <span className="mt-2 block text-base font-semibold">{item.label}</span>
            <span className="mt-1 block truncate font-mono text-xs text-muted">{item.url}</span>
          </button>
        ))}
      </div>
      {focus ? null : (
        <Card>
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">Dentro del runtime</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              ["Bloqueador", "navegador://bloqueador"],
              ["Runtime", "runtime://kernel"],
              ["Mercado", "navegador://mercado"],
              ["IA X", "navegador://ia"],
              ["Titularidad", "navegador://acerca"],
            ].map(([label, url]) => (
              <button
                key={url}
                type="button"
                onClick={() => go(url)}
                className="rounded-control border border-line px-3 py-2 text-sm"
              >
                {label}
              </button>
            ))}
          </div>
        </Card>
      )}
    </Frame>
  );
}

function Runtime() {
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTicks((value) => value + 1), 1000);
    return () => window.clearInterval(id);
  }, []);
  const blockerOn = useBrowser((state) => state.blockerOn);
  const proxyOn = useBrowser((state) => state.proxy.enabled);

  return (
    <Frame
      kicker="runtime://kernel"
      title="Runtime OS"
      lede="Módulos que la interfaz puede consultar. El scheduler de esta edición cuenta turnos de la vista, no procesos de Chromium."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {MODULES.map((mod) => {
          const hot = mod.id === "ads" ? blockerOn : mod.id === "proxy" ? proxyOn : true;
          return (
            <Card key={mod.id}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Cpu className="size-4 text-cyan" aria-hidden />
                  <h2 className="font-mono text-sm font-medium">{mod.name}</h2>
                </div>
                <span className={`text-xs font-medium ${hot ? "text-ok" : "text-muted"}`}>
                  {hot ? "en línea" : "inactivo"}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">{mod.detail}</p>
              <p className="mt-3 font-mono text-xs text-muted">tick {ticks}</p>
            </Card>
          );
        })}
      </div>
    </Frame>
  );
}

function Market() {
  const extensions = useBrowser((state) => state.extensions);
  const toggle = useBrowser((state) => state.toggleExtension);
  const installed = useBrowser((state) => state.installed);
  const install = useBrowser((state) => state.installPwa);
  const openApp = useBrowser((state) => state.openApp);

  return (
    <Frame kicker="Mercado" title="Extensiones y apps" lede="Lo que actives queda en esta sesión. Escudo estricto añade reglas y recarga la pestaña.">
      <div className="grid gap-3 md:grid-cols-3">
        {EXTENSIONS.map((item) => {
          const on = extensions.includes(item.id);
          return (
            <Card key={item.id}>
              <h2 className="text-base font-semibold">{item.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className={`mt-4 h-11 rounded-control px-4 text-sm font-semibold ${on ? "border border-line" : "grad-fill text-on-grad"}`}
              >
                {on ? "Quitar" : "Activar"}
              </button>
            </Card>
          );
        })}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {PWAS.map((app) => {
          const on = installed.includes(app.id);
          return (
            <Card key={app.id}>
              <p className="text-xs tracking-widest text-muted uppercase">{app.category}</p>
              <h2 className="mt-1 text-base font-semibold">{app.name}</h2>
              <p className="mt-2 text-sm text-muted">{app.summary}</p>
              <button
                type="button"
                onClick={() => (on ? openApp(app.id) : install(app.id))}
                className="mt-4 h-11 rounded-control border border-line px-4 text-sm font-medium"
              >
                {on ? "Abrir" : "Instalar"}
              </button>
            </Card>
          );
        })}
      </div>
    </Frame>
  );
}

function Vpn() {
  const node = useBrowser((state) => state.vpnNode);
  const setVpn = useBrowser((state) => state.setVpn);
  const tunnels = useBrowser((state) => state.tunnels);
  const activeId = useBrowser((state) => state.activeTunnelId);
  const addTunnel = useBrowser((state) => state.addTunnel);
  const removeTunnel = useBrowser((state) => state.removeTunnel);
  const useTunnel = useBrowser((state) => state.useTunnel);
  const [name, setName] = useState("");
  const [scheme, setScheme] = useState<"socks5" | "http" | "https" | "openvpn" | "wireguard">("socks5");
  const [host, setHost] = useState("");
  const [port, setPort] = useState("1080");
  const [user, setUser] = useState("");
  const ports = { socks5: "1080", http: "8080", https: "443", openvpn: "1194", wireguard: "51820" };

  return (
    <Frame
      kicker="Túneles"
      title="Los tuyos"
      lede="Anota el servidor que ya tienes. Esta página lo recuerda y no abre el túnel: tu IP sigue igual."
    >
      <Card>
        <form
          className="grid gap-3 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            addTunnel({ name: name.trim() || host.trim(), scheme, host, port, user });
            setName("");
            setHost("");
            setUser("");
          }}
        >
          <label className="block text-sm">
            Nombre
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Casa" className="mt-1 h-11 w-full rounded-control border border-line bg-elev px-3" />
          </label>
          <label className="block text-sm">
            Tipo
            <select
              value={scheme}
              onChange={(event) => {
                const next = event.target.value as typeof scheme;
                setScheme(next);
                setPort(ports[next]);
              }}
              className="mt-1 h-11 w-full rounded-control border border-line bg-elev px-3"
            >
              <option value="socks5">SOCKS5</option>
              <option value="http">HTTP</option>
              <option value="https">HTTPS</option>
              <option value="openvpn">OpenVPN</option>
              <option value="wireguard">WireGuard</option>
            </select>
          </label>
          <label className="block text-sm">
            Servidor
            <input value={host} onChange={(event) => setHost(event.target.value)} placeholder="vpn.ejemplo.com" className="mt-1 h-11 w-full rounded-control border border-line bg-elev px-3" />
          </label>
          <label className="block text-sm">
            Puerto
            <input value={port} onChange={(event) => setPort(event.target.value)} inputMode="numeric" className="mt-1 h-11 w-full rounded-control border border-line bg-elev px-3" />
          </label>
          <label className="block text-sm sm:col-span-2">
            Usuario, si hace falta
            <input value={user} onChange={(event) => setUser(event.target.value)} placeholder="opcional" className="mt-1 h-11 w-full rounded-control border border-line bg-elev px-3" />
          </label>
          <button type="submit" className="grad-fill h-11 rounded-control text-sm font-semibold text-on-grad sm:col-span-2">
            Guardar túnel
          </button>
        </form>
      </Card>
      {tunnels.length === 0 ? (
        <p className="text-sm text-muted">Todavía no hay ninguno. SOCKS y HTTP quedan apuntados en Ajustes. OpenVPN y WireGuard los abres en su programa.</p>
      ) : (
        <ul className="grid gap-3">
          {tunnels.map((item) => {
            const on = item.id === activeId;
            return (
              <li key={item.id} className={`rounded-card border px-4 py-4 ${on ? "border-cyan bg-card" : "border-line bg-card"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium">{item.name}</p>
                    <p className="truncate font-mono text-xs text-muted">
                      {item.scheme} · {item.host}:{item.port}
                      {item.user ? ` · ${item.user}` : ""}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => useTunnel(on ? null : item.id)} className="h-11 rounded-control border border-line px-4 text-sm">
                      {on ? "Pausar" : "Usar"}
                    </button>
                    <button type="button" onClick={() => removeTunnel(item.id)} className="h-11 rounded-control border border-line px-4 text-sm">
                      Quitar
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <Card>
        <p className="text-sm font-medium">Ciudades de ejemplo</p>
        <p className="mt-1 text-sm text-muted">No son servidores. Solo cambian la etiqueta del panel.</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {VPN_NODES.map((item) => {
            const on = node === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setVpn(on ? null : item.id)}
                  className={`flex h-11 w-full items-center justify-between rounded-control border px-3 text-left text-sm ${on ? "border-cyan" : "border-line"}`}
                >
                  <span>{item.city}</span>
                  <span className="text-xs text-muted">{on ? "elegida" : item.country}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </Card>
    </Frame>
  );
}

function RuleCheck({
  blockerOn,
  rules,
  allowHosts,
  pageHost,
}: {
  blockerOn: boolean;
  rules: ReturnType<typeof collectRules>;
  allowHosts: string[];
  pageHost: string;
}) {
  const [value, setValue] = useState("");
  const result = explainAddress(value, rules, { blockerOn, allowHosts, pageHost });
  const tone =
    result.tone === "block" ? "text-magenta" : result.tone === "pass" ? "text-ok" : "text-fg";
  const examples = [
    { label: "Un anuncio", url: "https://ads.doubleclick.net/pagead/anuncio" },
    { label: "Un rastreador", url: "https://www.googletagmanager.com/gtm.js" },
    { label: "Del propio sitio", url: "https://lab.trackers/app.js" },
  ];

  return (
    <Card>
      <p className="text-sm font-semibold">¿Esto se bloquea?</p>
      <p className="mt-1 text-sm text-muted">Pega una dirección. La respuesta es una frase, no una fórmula.</p>
      <form
        className="mt-3 flex flex-col gap-2 sm:flex-row"
        onSubmit={(event) => event.preventDefault()}
      >
        <label className="sr-only" htmlFor="rule-check">Dirección a probar</label>
        <input
          id="rule-check"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="https://ads.doubleclick.net/anuncio"
          className="h-11 min-w-0 flex-1 rounded-control border border-line bg-elev px-3 text-sm"
        />
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {examples.map((example) => (
          <button
            key={example.url}
            type="button"
            onClick={() => setValue(example.url)}
            className="h-10 rounded-control border border-line px-3 text-sm"
          >
            {example.label}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-control bg-elev px-4 py-3">
        <p className={`text-lg font-semibold ${tone}`}>{result.title}</p>
        <p className="mt-1 text-sm leading-relaxed">{result.detail}</p>
      </div>
    </Card>
  );
}

function Blocker() {
  const on = useBrowser((state) => state.blockerOn);
  const toggle = useBrowser((state) => state.toggleBlocker);
  const total = useBrowser((state) => state.blockedTotal);
  const log = useBrowser((state) => state.requestLog);
  const strict = useBrowser((state) => state.extensions.includes("strict"));
  const custom = useBrowser((state) => state.customRules);
  const disabled = useBrowser((state) => state.disabledCategories);
  const allowHosts = useBrowser((state) => state.allowHosts);
  const toggleCategory = useBrowser((state) => state.toggleCategory);
  const addRule = useBrowser((state) => state.addCustomRule);
  const removeRule = useBrowser((state) => state.removeCustomRule);
  const toggleAllow = useBrowser((state) => state.toggleAllowHost);
  const pageUrl = useBrowser((state) => activeTab(state).url);
  const [filter, setFilter] = useState("");
  const [draft, setDraft] = useState("");
  const rules = collectRules(strict, custom, disabled);
  const catalog = collectRules(strict, custom, []);
  const shown = catalog.filter((rule) =>
    `${rule.pattern} ${rule.note} ${rule.category}`.toLowerCase().includes(filter.trim().toLowerCase()),
  );
  const blockedNow = log.filter((item) => item.blocked).length;
  const resolved = resolveUrl(pageUrl);
  const siteHost = resolved.kind === "site" ? resolved.site.host : "";
  const allowed = siteHost ? allowHosts.includes(siteHost) : false;

  return (
    <Frame
      kicker="Filtro"
      title="Bloqueador"
      lede="Para anuncios y rastreadores. Arriba puedes probar cualquier dirección y leer la respuesta en una frase."
    >
      <RuleCheck blockerOn={on} rules={rules} allowHosts={allowHosts} pageHost={siteHost} />
      <div className="grid gap-3 sm:grid-cols-3">
        <Card>
          <p className="text-xs tracking-widest text-muted uppercase">Estado</p>
          <p className="mt-2 text-lg font-semibold">{on ? "Activo" : "En pausa"}</p>
          <button type="button" onClick={toggle} className="mt-3 h-11 rounded-control border border-line px-4 text-sm font-medium">
            {on ? "Pausar" : "Activar"}
          </button>
        </Card>
        <Card>
          <p className="text-xs tracking-widest text-muted uppercase">Esta pestaña</p>
          <p className="mt-2 font-mono text-2xl">{blockedNow}</p>
        </Card>
        <Card>
          <p className="text-xs tracking-widest text-muted uppercase">Sesión</p>
          <p className="mt-2 font-mono text-2xl">{total}</p>
        </Card>
      </div>
      <Card>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Qué filtrar</p>
        <p className="mt-2 text-sm text-muted">Toca para apagar un grupo. Anuncios y rastreo son los que más se notan.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const off = disabled.includes(category.id);
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => toggleCategory(category.id)}
                className={`h-11 rounded-control px-3 text-sm ${off ? "border border-line text-muted" : "border border-cyan"}`}
              >
                {category.label}
                {off ? " · apagado" : ""}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => toggleAllow(siteHost)}
          className="mt-3 h-11 rounded-control border border-line px-4 text-sm"
        >
          {siteHost ? (allowed ? `Volver a filtrar ${siteHost}` : `Dejar pasar todo ${siteHost}`) : "Abre Aurora o el laboratorio si quieres dejar pasar un sitio entero"}
        </button>
      </Card>
      <Card>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Qué pasó en esta pestaña</p>
        {log.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Abre el laboratorio o Aurora. Al cambiar de pestaña esto se queda guardado.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {log.map((item) => {
              const why = rules.find((rule) => rule.pattern === item.rule);
              return (
              <li key={item.id} className="flex items-start justify-between gap-3 py-3">
                <span className="min-w-0">
                  <span className="block truncate font-mono text-xs">{item.url}</span>
                  <span className="text-xs text-muted">{why && item.blocked ? why.note : item.kind}</span>
                </span>
                <span className={`shrink-0 text-xs font-semibold ${item.blocked ? "text-magenta" : "text-ok"}`}>
                  {item.blocked ? "bloqueada" : "pasa"}
                </span>
              </li>
              );
            })}
          </ul>
        )}
      </Card>
      <Card>
        <p className="text-sm font-semibold">Bloquear un sitio más</p>
        <p className="mt-1 text-sm text-muted">Escribe el dominio. No hace falta ninguna sintaxis.</p>
        <form
          className="mt-3 flex flex-col gap-2 sm:flex-row"
          onSubmit={(event) => {
            event.preventDefault();
            addRule(draft);
            setDraft("");
          }}
        >
          <label className="sr-only" htmlFor="custom-rule">Sitio a bloquear</label>
          <input
            id="custom-rule"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="anuncios.ejemplo.com"
            className="h-11 min-w-0 flex-1 rounded-control border border-line bg-elev px-3 text-sm"
          />
          <button type="submit" className="grad-fill h-11 rounded-control px-4 text-sm font-semibold text-on-grad">
            Bloquear
          </button>
        </form>
        {custom.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {custom.map((rule) => (
              <li key={rule.id} className="flex items-center gap-2">
                <span className="min-w-0 flex-1 truncate text-sm">{rule.note}</span>
                <button type="button" onClick={() => removeRule(rule.id)} className="h-10 rounded-control px-3 text-xs">
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <details className="mt-4">
          <summary className="cursor-pointer text-sm text-muted">Ver las {catalog.length} reglas, si te interesa el detalle</summary>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">{rules.length} activas</p>
            <input
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder="Buscar"
              className="h-11 rounded-control border border-line bg-elev px-3 text-sm sm:w-56"
              aria-label="Buscar reglas"
            />
          </div>
          <ul className="mt-3 max-h-80 space-y-2 overflow-auto nx-scroll">
            {shown.map((rule) => {
              const off = disabled.includes(rule.category);
              return (
                <li key={rule.id} className={`flex items-baseline justify-between gap-3 rounded-control px-3 py-2 ${off ? "text-muted" : "bg-elev"}`}>
                  <span className="min-w-0">
                    <span className="block text-sm">{rule.note}</span>
                    <span className="block truncate font-mono text-xs text-muted">{rule.pattern}</span>
                  </span>
                  <span className="shrink-0 text-xs">{CATEGORIES.find((item) => item.id === rule.category)?.label ?? "Tuya"}</span>
                </li>
              );
            })}
          </ul>
        </details>
      </Card>
    </Frame>
  );
}

function Mine() {
  const on = useBrowser((state) => state.mineSim);
  const setMine = useBrowser((state) => state.setMine);
  const [rate, setRate] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = window.setInterval(() => setRate(118 + Math.round(Math.random() * 14)), 700);
    return () => window.clearInterval(id);
  }, [on]);

  return (
    <Frame kicker="Demostración" title="Minería" lede="Animación de un panel. No calcula hashes ni usa tu equipo para ello.">
      <Card className="border-warn/40">
        <div className="flex items-start gap-3">
          <Flame className="mt-0.5 size-4 text-warn" aria-hidden />
          <p className="text-sm leading-relaxed">
            Igual que en el escritorio: este panel es una demostración de interfaz. El botón solo mueve un número en pantalla.
          </p>
        </div>
      </Card>
      <Card>
        <p className="font-mono text-3xl">{on ? rate.toFixed(0) : "0"} <span className="text-base text-muted">h/s ficticios</span></p>
        <button
          type="button"
          onClick={() => setMine(!on)}
          className="mt-4 h-11 rounded-control border border-line px-4 text-sm font-semibold"
        >
          {on ? "Detener simulación" : "Simular"}
        </button>
      </Card>
    </Frame>
  );
}

function AiPage() {
  return (
    <Frame kicker="Cortex local" title="IA X" lede="Motor de la sesión. Resume la página abierta, marca favoritos y lee el contador del bloqueador.">
      <ChatThread />
    </Frame>
  );
}

export function ChatThread({ inputId = "ai-input" }: { inputId?: string }) {
  const messages = useBrowser((state) => state.messages);
  const ask = useBrowser((state) => state.ask);
  const [text, setText] = useState("");
  const prompts = ["Resume esta página", "¿Cuánto bloqueaste?", "Guarda este favorito"];

  return (
    <div className="flex min-h-80 flex-col">
      <ul className="flex flex-1 flex-col gap-3">
        {messages.map((message) => (
          <li
            key={message.id}
            className={`max-w-[40rem] rounded-card px-4 py-3 text-sm leading-relaxed ${
              message.role === "user" ? "ml-auto bg-elev" : "border border-line bg-card"
            }`}
          >
            {message.text}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-2">
        {prompts.map((prompt) => (
          <button key={prompt} type="button" onClick={() => ask(prompt)} className="rounded-control border border-line px-3 py-2 text-xs">
            {prompt}
          </button>
        ))}
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          ask(text);
          setText("");
        }}
      >
        <label className="sr-only" htmlFor={inputId}>
          Mensaje para IA X
        </label>
        <input
          id={inputId}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Pregunta sobre esta página"
          className="h-12 min-w-0 flex-1 rounded-control border border-line bg-elev px-3 text-sm"
        />
        <button type="submit" className="grad-fill h-12 rounded-control px-4 text-sm font-semibold text-on-grad">
          Enviar
        </button>
      </form>
    </div>
  );
}

function Bookmarks() {
  const items = useBrowser((state) => state.bookmarks);
  const go = useBrowser((state) => state.go);
  const remove = useBrowser((state) => state.removeBookmark);
  const categories = Array.from(new Set(items.map((item) => item.category)));

  return (
    <Frame kicker="SessionStore" title="Favoritos" lede="Se quedan en este navegador. La estrella de la barra guarda o quita la página abierta.">
      {items.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">No hay favoritos. Abre una página y pulsa la estrella.</p>
        </Card>
      ) : (
        categories.map((category) => (
          <Card key={category}>
            <p className="text-xs font-semibold tracking-widest text-muted uppercase">{category}</p>
            <ul className="mt-2 divide-y divide-line">
              {items
                .filter((item) => item.category === category)
                .map((item) => (
                  <li key={item.id} className="flex items-center gap-2 py-3">
                    <button type="button" onClick={() => go(item.url)} className="min-w-0 flex-1 text-left">
                      <span className="block text-sm font-medium">{item.title}</span>
                      <span className="block truncate font-mono text-xs text-muted">{item.url}</span>
                    </button>
                    <button type="button" onClick={() => remove(item.id)} className="grid size-11 place-items-center rounded-control" aria-label={`Quitar ${item.title}`}>
                      <Trash2 className="size-4" />
                    </button>
                  </li>
                ))}
            </ul>
          </Card>
        ))
      )}
    </Frame>
  );
}

function HistoryPage() {
  const items = useBrowser((state) => state.history);
  const go = useBrowser((state) => state.go);
  const clear = useBrowser((state) => state.clearHistory);
  const [q, setQ] = useState("");
  const shown = items.filter((item) => `${item.title} ${item.url}`.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <Frame kicker="BrowserKernel" title="Historial">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="Filtrar"
          aria-label="Filtrar historial"
          className="h-11 min-w-0 flex-1 rounded-control border border-line bg-elev px-3 text-sm"
        />
        <button type="button" onClick={clear} className="h-11 rounded-control border border-line px-4 text-sm">
          Vaciar
        </button>
      </div>
      {shown.length === 0 ? (
        <p className="text-sm text-muted">Nada que mostrar.</p>
      ) : (
        <ul className="divide-y divide-line rounded-card border border-line bg-card px-4">
          {shown.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => go(item.url)} className="w-full py-3 text-left">
                <span className="block text-sm font-medium">{item.title}</span>
                <span className="block truncate font-mono text-xs text-muted">{item.url}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Frame>
  );
}

function SettingsPage() {
  const theme = useBrowser((state) => state.theme);
  const setTheme = useBrowser((state) => state.setTheme);
  const home = useBrowser((state) => state.home);
  const setHome = useBrowser((state) => state.setHome);
  const proxy = useBrowser((state) => state.proxy);
  const setProxy = useBrowser((state) => state.setProxy);
  const exportSession = useBrowser((state) => state.exportSession);
  const startDownload = useBrowser((state) => state.startDownload);

  return (
    <Frame kicker="Ajustes" title="Esta sesión" lede="Tema, página de inicio y el proxy de un solo servidor. Si tienes varios, anótalos en VPN. La contraseña no se guarda.">
      <Card>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Apariencia</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => setTheme("dark")} className={`h-11 rounded-control px-4 text-sm ${theme === "dark" ? "grad-fill text-on-grad" : "border border-line"}`}>
            Dark Space
          </button>
          <button type="button" onClick={() => setTheme("light")} className={`h-11 rounded-control px-4 text-sm ${theme === "light" ? "grad-fill text-on-grad" : "border border-line"}`}>
            Light Aura
          </button>
        </div>
        <p className="mt-4 text-xs font-semibold tracking-widest text-muted uppercase">Inicio de pestaña nueva</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => setHome("navegador://dashboard")} className={`h-11 rounded-control px-4 text-sm ${home.endsWith("dashboard") ? "border border-cyan" : "border border-line"}`}>
            Dashboard
          </button>
          <button type="button" onClick={() => setHome("navegador://inicio")} className={`h-11 rounded-control px-4 text-sm ${home.endsWith("inicio") ? "border border-cyan" : "border border-line"}`}>
            Navegar
          </button>
        </div>
      </Card>
      <Card>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Proxy</p>
        <p className="mt-2 text-sm text-muted">
          SOCKS5, SOCKS4, HTTP o HTTPS. En la edición web el perfil se muestra en la barra; no reescribe la conexión.
        </p>
        <form
          className="mt-4 grid gap-3 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            setProxy({ enabled: true });
          }}
        >
          <label className="text-sm">
            Esquema
            <select
              value={proxy.scheme}
              onChange={(event) => setProxy({ scheme: event.target.value as typeof proxy.scheme })}
              className="mt-1 h-11 w-full rounded-control border border-line bg-elev px-3"
            >
              <option value="socks5">SOCKS5</option>
              <option value="socks4">SOCKS4</option>
              <option value="http">HTTP</option>
              <option value="https">HTTPS</option>
            </select>
          </label>
          <label className="text-sm">
            Puerto
            <input
              value={proxy.port}
              onChange={(event) => setProxy({ port: event.target.value })}
              inputMode="numeric"
              className="mt-1 h-11 w-full rounded-control border border-line bg-elev px-3 font-mono"
            />
          </label>
          <label className="text-sm sm:col-span-2">
            Host
            <input
              value={proxy.host}
              onChange={(event) => setProxy({ host: event.target.value })}
              placeholder="127.0.0.1"
              className="mt-1 h-11 w-full rounded-control border border-line bg-elev px-3 font-mono"
            />
          </label>
          <label className="text-sm">
            Usuario
            <input
              value={proxy.user}
              onChange={(event) => setProxy({ user: event.target.value })}
              className="mt-1 h-11 w-full rounded-control border border-line bg-elev px-3"
            />
          </label>
          <label className="text-sm">
            Contraseña en memoria
            <input
              type="password"
              value={proxy.password}
              onChange={(event) => setProxy({ password: event.target.value })}
              autoComplete="off"
              className="mt-1 h-11 w-full rounded-control border border-line bg-elev px-3"
            />
          </label>
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            <button type="submit" className="grad-fill h-11 rounded-control px-4 text-sm font-semibold text-on-grad">
              Usar perfil
            </button>
            <button type="button" onClick={() => setProxy({ enabled: false })} className="h-11 rounded-control border border-line px-4 text-sm">
              Apagar
            </button>
          </div>
        </form>
      </Card>
      <Card>
        <p className="text-xs font-semibold tracking-widest text-muted uppercase">Archivos</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => startDownload("rules")} className="h-11 rounded-control border border-line px-4 text-sm">
            Descargar reglas
          </button>
          <button type="button" onClick={() => startDownload("report")} className="h-11 rounded-control border border-line px-4 text-sm">
            Informe de privacidad
          </button>
          <button type="button" onClick={exportSession} className="h-11 rounded-control border border-line px-4 text-sm">
            Exportar sesión
          </button>
        </div>
        <p className="mt-3 text-xs text-muted">Atajos: Ctrl+T pestaña, Ctrl+Shift+T reabrir, Ctrl+Tab cambiar, Ctrl+W cerrar, Ctrl+1 a 9 elegir, Ctrl+L dirección, Ctrl+D favorito. Clic derecho en una pestaña para fijarla o duplicarla.</p>
      </Card>
    </Frame>
  );
}

function About() {
  const rows = [
    ["Producto", "Navegador X"],
    ["Versión", `${VERSION} · edición web`],
    ["Autor", "cryptojacxas-ship-it"],
    ["Licencia", "MIT"],
    ["Motor de esta vista", "Runtime web sobre el navegador anfitrión"],
    ["Escritorio", "Electron / Chromium, bloqueador y proxy de red"],
  ];
  return (
    <Frame kicker="Titularidad" title="De quién es esto" lede="Autor, licencia y qué hace de verdad cada edición.">
      <Card>
        <dl className="divide-y divide-line">
          {rows.map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="text-sm font-medium sm:text-right">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>
      <Card>
        <p className="text-sm leading-relaxed">
          Los paneles de minería y de VPN son demostración de interfaz. El bloqueador sí decide sobre el catálogo de esta edición y deja contadores. El proxy se valida y se recuerda; en el escritorio además se aplica a la red.
        </p>
      </Card>
    </Frame>
  );
}

function SearchView({ q }: { q: string }) {
  const go = useBrowser((state) => state.go);
  const hits = searchCatalog(q);
  return (
    <Frame kicker="Buscar" title={q ? `Resultados para “${q}”` : "Buscar"} lede="Catálogo interno y páginas del runtime.">
      {hits.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">Sin coincidencias. Prueba privacidad, kernel o pwa.</p>
        </Card>
      ) : (
        <ul className="flex flex-col gap-3">
          {hits.map((hit) => (
            <li key={hit.url}>
              <button type="button" onClick={() => go(hit.url)} className="w-full rounded-card border border-line bg-card p-4 text-left">
                <span className="text-xs tracking-widest text-cyan uppercase">{hit.kicker}</span>
                <span className="mt-1 block text-base font-semibold">{hit.title}</span>
                <span className="mt-1 block text-sm text-muted">{hit.blurb}</span>
                <span className="mt-2 block truncate font-mono text-xs text-muted">{hit.url}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Frame>
  );
}

function ExternalView({ url }: { url: string }) {
  const go = useBrowser((state) => state.go);
  return (
    <Frame kicker="Fuera del catálogo" title="Este sitio no se incrusta" lede="La edición web no mete páginas ajenas en un marco: la mayoría lo impide y el resto no sería el motor real.">
      <Card>
        <div className="flex items-start gap-3">
          <Globe className="mt-0.5 size-4 text-cyan" aria-hidden />
          <p className="break-all font-mono text-sm">{url}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => go(`navegador://buscar?q=${encodeURIComponent(url)}`)} className="grad-fill h-11 rounded-control px-4 text-sm font-semibold text-on-grad">
            Buscar en el catálogo
          </button>
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(url);
            }}
            className="h-11 rounded-control border border-line px-4 text-sm"
          >
            Copiar dirección
          </button>
        </div>
      </Card>
    </Frame>
  );
}

function MissingView({ url, title }: { url: string; title: string }) {
  const go = useBrowser((state) => state.go);
  return (
    <Frame kicker="404" title={title}>
      <Card>
        <p className="break-all font-mono text-sm text-muted">{url}</p>
        <button type="button" onClick={() => go("navegador://inicio")} className="mt-4 h-11 rounded-control border border-line px-4 text-sm">
          Volver a navegar
        </button>
      </Card>
    </Frame>
  );
}

function SiteView({ site, article }: { site: Site; article: Article }) {
  const go = useBrowser((state) => state.go);
  const blockerOn = useBrowser((state) => state.blockerOn);
  const strict = useBrowser((state) => state.extensions.includes("strict"));
  const custom = useBrowser((state) => state.customRules);
  const disabled = useBrowser((state) => state.disabledCategories);
  const allowHosts = useBrowser((state) => state.allowHosts);
  const rules = collectRules(strict, custom, disabled);
  const startDownload = useBrowser((state) => state.startDownload);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6">
      <p className="font-mono text-xs text-cyan">{site.host}</p>
      <p className="mt-3 text-xs font-semibold tracking-widest text-muted uppercase">{article.kicker}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{article.title}</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">{article.standfirst}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {site.pages.map((page) => (
          <button
            key={page.path}
            type="button"
            onClick={() => go(`https://${site.host}${page.path}`)}
            className={`h-10 rounded-control px-3 text-sm ${page.path === article.path ? "border border-cyan" : "border border-line"}`}
          >
            {page.kicker}
          </button>
        ))}
      </div>
      {article.ads.map((ad) => {
        const blocked = blockerOn && isBlocked(ad.url, rules, site.host, allowHosts);
        return (
          <aside key={ad.id} className="mt-5 rounded-control border border-dashed border-line-strong px-4 py-3">
            {blocked ? (
              <p className="flex items-center gap-2 text-sm text-magenta">
                <Ban className="size-4" aria-hidden />
                Solicitud cancelada · {ad.label}
              </p>
            ) : (
              <p className="text-sm text-muted">
                Anuncio de demostración · {ad.label}
                <span className="mt-1 block truncate font-mono text-xs">{ad.url}</span>
              </p>
            )}
          </aside>
        );
      })}
      <div className="mt-6 space-y-4">
        {article.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className="text-base leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
      {site.id === "docs" ? (
        <button type="button" onClick={() => startDownload("arquitectura")} className="mt-6 inline-flex h-11 items-center gap-2 rounded-control border border-line px-4 text-sm">
          <Download className="size-4" aria-hidden />
          Descargar nota
        </button>
      ) : null}
      {site.id === "pwa" ? <PwaDirectory /> : null}
      {site.id === "lab" ? (
        <p className="mt-6 flex items-center gap-2 text-sm text-muted">
          <Shield className="size-4" aria-hidden />
          Lo que es del propio laboratorio se ve. Lo que viene de otra empresa, si el bloqueador está activo, no.
        </p>
      ) : null}
    </article>
  );
}

function PwaDirectory() {
  const installed = useBrowser((state) => state.installed);
  const install = useBrowser((state) => state.installPwa);
  const openApp = useBrowser((state) => state.openApp);
  return (
    <ul className="mt-6 grid gap-3">
      {PWAS.map((app) => {
        const on = installed.includes(app.id);
        return (
          <li key={app.id} className="flex items-center justify-between gap-3 rounded-card border border-line bg-card p-4">
            <span>
              <span className="block font-medium">{app.name}</span>
              <span className="block text-sm text-muted">{app.summary}</span>
            </span>
            <button type="button" onClick={() => (on ? openApp(app.id) : install(app.id))} className="h-11 shrink-0 rounded-control border border-line px-3 text-sm">
              {on ? "Abrir" : "Instalar"}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function StandaloneApp() {
  const id = useBrowser((state) => state.appMode);
  const openApp = useBrowser((state) => state.openApp);
  const uninstall = useBrowser((state) => state.uninstallPwa);
  const app = PWAS.find((item) => item.id === id);
  if (!app || !id) return null;

  return (
    <div className="flex h-dvh flex-col bg-canvas text-fg">
      <header className="flex items-center gap-2 border-b border-line px-3 py-2">
        <button type="button" onClick={() => openApp(null)} className="h-11 rounded-control px-3 text-sm">
          Volver
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{app.name}</p>
          <p className="text-xs text-muted">Ventana de aplicación · sin pestañas</p>
        </div>
        <button type="button" onClick={() => uninstall(id)} className="h-11 rounded-control px-3 text-sm text-muted">
          Quitar
        </button>
      </header>
      <div className="min-h-0 flex-1 overflow-auto nx-scroll">
        {id === "notas" ? <NotesApp /> : null}
        {id === "tareas" ? <TasksApp /> : null}
        {id === "reloj" ? <ClockApp /> : null}
        {id === "lector" ? <ReaderApp /> : null}
      </div>
    </div>
  );
}

function NotesApp() {
  const notes = useBrowser((state) => state.notes);
  const setNotes = useBrowser((state) => state.setNotes);
  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <label htmlFor="notes" className="text-xs font-semibold tracking-widest text-muted uppercase">
        Notas de la sesión
      </label>
      <textarea
        id="notes"
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="Escribe. Se queda en este navegador."
        className="mt-3 h-80 w-full resize-none rounded-card border border-line bg-card p-4 text-sm leading-relaxed"
      />
    </div>
  );
}

function TasksApp() {
  const tasks = useBrowser((state) => state.tasks);
  const add = useBrowser((state) => state.addTask);
  const toggle = useBrowser((state) => state.toggleTask);
  const [text, setText] = useState("");
  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <form
        className="flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (!text.trim()) return;
          add(text.trim());
          setText("");
        }}
      >
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Nueva tarea"
          aria-label="Nueva tarea"
          className="h-12 min-w-0 flex-1 rounded-control border border-line bg-card px-3 text-sm"
        />
        <button type="submit" className="grad-fill h-12 rounded-control px-4 text-sm font-semibold text-on-grad">
          Añadir
        </button>
      </form>
      <ul className="mt-4 divide-y divide-line">
        {tasks.map((task) => (
          <li key={task.id}>
            <button type="button" onClick={() => toggle(task.id)} className="flex w-full items-center gap-3 py-3 text-left">
              <span className={`grid size-5 place-items-center rounded-full border ${task.done ? "border-cyan bg-cyan text-canvas" : "border-line-strong"}`}>
                {task.done ? <Check className="size-3" /> : null}
              </span>
              <span className={task.done ? "text-muted line-through" : ""}>{task.text}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ClockApp() {
  const [label, setLabel] = useState("--:--:--");
  useEffect(() => {
    const tick = () =>
      setLabel(new Date().toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="grid h-full place-items-center px-4">
      <p className="grad-text font-mono text-5xl font-semibold sm:text-7xl">{label}</p>
    </div>
  );
}

function ReaderApp() {
  const bookmarks = useBrowser((state) => state.bookmarks);
  const go = useBrowser((state) => state.go);
  const openApp = useBrowser((state) => state.openApp);
  return (
    <ul className="mx-auto max-w-xl px-4 py-6">
      {bookmarks.length === 0 ? (
        <li className="text-sm text-muted">No hay favoritos para leer.</li>
      ) : (
        bookmarks.map((item) => (
          <li key={item.id} className="border-b border-line">
            <button
              type="button"
              onClick={() => {
                openApp(null);
                go(item.url);
              }}
              className="flex w-full items-center gap-3 py-4 text-left"
            >
              <Star className="size-4 text-magenta" aria-hidden />
              <span>
                <span className="block font-medium">{item.title}</span>
                <span className="block truncate font-mono text-xs text-muted">{item.url}</span>
              </span>
            </button>
          </li>
        ))
      )}
    </ul>
  );
}

export function xrayLines(resolved: Resolved): string[] {
  if (resolved.kind === "site") {
    return [
      `document ${resolved.site.host}`,
      `  h1 ${resolved.article.title}`,
      `  p standfirst`,
      ...resolved.article.paragraphs.map((_, index) => `  p ${index + 1}`),
      ...resolved.article.ads.map((ad) => `  aside ${ad.label}`),
    ];
  }
  return [`section ${resolved.title}`, `  url ${resolved.url}`, "  header", "  main"];
}
