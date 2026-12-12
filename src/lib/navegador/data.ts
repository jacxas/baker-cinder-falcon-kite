export const VERSION = "0.3.3-alpha";
export const AUTHOR = "cryptojacxas-ship-it";

export type PageId =
  | "dashboard"
  | "home"
  | "runtime"
  | "market"
  | "vpn"
  | "blocker"
  | "mine"
  | "ai"
  | "bookmarks"
  | "history"
  | "settings"
  | "about"
  | "search"
  | "missing"
  | "external";

export type RuleCategory = "ads" | "trackers" | "social" | "annoyance" | "exception" | "custom";

export type Rule = { id: string; pattern: string; note: string; category: RuleCategory };

export const CATEGORIES: { id: RuleCategory; label: string }[] = [
  { id: "ads", label: "Anuncios" },
  { id: "trackers", label: "Rastreo" },
  { id: "social", label: "Social" },
  { id: "annoyance", label: "Molestias" },
  { id: "exception", label: "Excepciones" },
];

function pack(category: RuleCategory, prefix: string, rows: [string, string][]): Rule[] {
  return rows.map(([pattern, note], index) => ({
    id: `${prefix}${index + 1}`,
    pattern,
    note,
    category,
  }));
}

export type Resource = {
  url: string;
  kind: "document" | "script" | "image" | "xhr" | "font";
};

export type AdSlot = { id: string; url: string; label: string };

export type Article = {
  path: string;
  title: string;
  kicker: string;
  standfirst: string;
  paragraphs: string[];
  ads: AdSlot[];
};

export type Site = {
  id: string;
  host: string;
  title: string;
  blurb: string;
  accent: "magenta" | "cyan" | "violet";
  pages: Article[];
  resources: Resource[];
};

export type PwaApp = {
  id: string;
  name: string;
  summary: string;
  category: string;
};

export type Extension = {
  id: string;
  name: string;
  summary: string;
};

export type VpnNode = {
  id: string;
  city: string;
  country: string;
  ms: number;
};

export type Resolved =
  | { kind: "page"; url: string; title: string; page: PageId }
  | { kind: "site"; url: string; title: string; site: Site; article: Article }
  | { kind: "search"; url: string; title: string; q: string }
  | { kind: "external"; url: string; title: string }
  | { kind: "missing"; url: string; title: string };

export const RULES: Rule[] = [
  ...pack("ads", "a", [
    ["||doubleclick.net^", "Inventario display"],
    ["||googlesyndication.com^", "Anuncios de red"],
    ["||googleadservices.com^", "Conversión"],
    ["||adnxs.com^", "Exchange"],
    ["||taboola.com^", "Recomendados de pago"],
    ["||outbrain.com^", "Widgets de clic"],
    ["||criteo.com^", "Retargeting"],
    ["||ads-twitter.com^", "Píxel de anuncios"],
    ["||amazon-adsystem.com^", "Anuncios de tienda"],
    ["||moatads.com^", "Visibilidad"],
    ["||pubmatic.com^", "Header bidding"],
    ["||rubiconproject.com^", "Exchange"],
    ["||smartadserver.com^", "Servidor de anuncios"],
    ["||teads.tv^", "Vídeo in-read"],
    ["||2mdn.net^", "Creatividades"],
    ["||adsafeprotected.com^", "Verificación"],
    ["||casalemedia.com^", "Exchange"],
    ["||openx.net^", "Exchange"],
    ["||contextweb.com^", "Exchange"],
    ["||adform.net^", "Servidor de anuncios"],
    ["||serving-sys.com^", "Creatividades"],
    ["||media.net^", "Anuncios contextuales"],
    ["||revcontent.com^", "Recomendados de pago"],
    ["||mgid.com^", "Nativo"],
    ["||adroll.com^", "Retargeting"],
    ["||bidswitch.net^", "Puja"],
    ["||advertising.com^", "Red"],
    ["||adsrvr.org^", "Plataforma"],
    ["||quantserve.com^", "Medición de anuncios"],
    ["||sharethrough.com^", "Nativo"],
    ["||triplelift.com^", "Nativo"],
    ["||yieldmo.com^", "Móvil"],
    ["||indexww.com^", "Exchange"],
    ["*/ads/*", "Ruta genérica /ads/"],
    ["*/pagead/*", "Pagead"],
    ["*/adserver/*", "Ruta de adserver"],
  ]),
  ...pack("trackers", "t", [
    ["||analytics.google.com^", "Analítica"],
    ["||google-analytics.com^", "Analítica"],
    ["||googletagmanager.com^", "Gestor de etiquetas"],
    ["||hotjar.com^", "Grabación de sesión"],
    ["||scorecardresearch.com^", "Medición"],
    ["||chartbeat.com^", "Métricas editoriales"],
    ["||mouseflow.com^", "Grabación"],
    ["||fullstory.com^", "Grabación"],
    ["||segment.io^", "Datos de producto"],
    ["||segment.com^", "Datos de producto"],
    ["||mixpanel.com^", "Analítica"],
    ["||amplitude.com^", "Analítica"],
    ["||mc.yandex.ru^", "Métrica"],
    ["||newrelic.com^", "Rendimiento"],
    ["||nr-data.net^", "Rendimiento"],
    ["||sentry.io^", "Errores de terceros"],
    ["||demdex.net^", "Audiencias"],
    ["||omtrdc.net^", "Audiencias"],
    ["||everesttech.net^", "Audiencias"],
    ["||optimizely.com^", "Experimentos"],
  ]),
  ...pack("social", "s", [
    ["||facebook.net^", "Píxel social"],
    ["||connect.facebook.net^", "SDK social"],
    ["||platform.twitter.com^", "Widget social"],
    ["||snap.licdn.com^", "Píxel profesional"],
    ["||analytics.tiktok.com^", "Píxel"],
    ["||sc-static.net^", "Píxel"],
    ["||widget.social.example^", "Widget de demostración"],
  ]),
  ...pack("annoyance", "n", [
    ["||popads.net^", "Pop-up"],
    ["||popcash.net^", "Pop-under"],
    ["||propellerads.com^", "Interstitial"],
    ["||exoclick.com^", "Red emergente"],
    ["||onesignal.com^", "Avisos push"],
    ["||juicyads.com^", "Anuncios invasivos"],
  ]),
  {
    id: "x1",
    pattern: "@@||lab.trackers^$~third-party",
    note: "El laboratorio: sus propios recursos sí pasan",
    category: "exception",
  },
];

export const EXTRA_STRICT: Rule[] = [
  { id: "e1", pattern: "||fonts.gstatic.example^", note: "Modo estricto: terceros decorativos", category: "annoyance" },
  { id: "e2", pattern: "||widget.social.example^$third-party", note: "Modo estricto: widgets sociales", category: "social" },
];

export const PWAS: PwaApp[] = [
  {
    id: "notas",
    name: "Notas X",
    summary: "Bloc de notas que vive en esta sesión, sin cuenta.",
    category: "Productividad",
  },
  {
    id: "tareas",
    name: "Tareas X",
    summary: "Lista corta con hechos y pendientes.",
    category: "Productividad",
  },
  {
    id: "reloj",
    name: "Reloj orbital",
    summary: "Reloj de escritorio con la hora local.",
    category: "Utilidad",
  },
  {
    id: "lector",
    name: "Lector",
    summary: "Abre tus favoritos en una ventana sin pestañas.",
    category: "Lectura",
  },
];

export const EXTENSIONS: Extension[] = [
  {
    id: "strict",
    name: "Escudo estricto",
    summary: "Suma reglas contra widgets sociales y recursos decorativos de terceros.",
  },
  {
    id: "focus",
    name: "Modo enfoque",
    summary: "La página de inicio enseña solo el buscador y los accesos directos.",
  },
  {
    id: "latency",
    name: "Latencia siempre",
    summary: "Deja el tiempo de carga visible en la barra de estado.",
  },
];

export const VPN_NODES: VpnNode[] = [
  { id: "mad", city: "Madrid", country: "España", ms: 18 },
  { id: "sao", city: "São Paulo", country: "Brasil", ms: 142 },
  { id: "fra", city: "Fráncfort", country: "Alemania", ms: 36 },
  { id: "tyo", city: "Tokio", country: "Japón", ms: 214 },
  { id: "lis", city: "Lisboa", country: "Portugal", ms: 27 },
];

const auroraAds: AdSlot[] = [
  { id: "a1", url: "https://ads.doubleclick.net/pagead/aurora", label: "Banner superior" },
  { id: "a2", url: "https://cdn.taboola.com/libtrc/aurora", label: "Recomendados de pago" },
];

export const SITES: Site[] = [
  {
    id: "aurora",
    host: "aurora.news",
    title: "Aurora Daily",
    blurb: "Portada breve sobre privacidad, runtimes y la web instalable.",
    accent: "magenta",
    pages: [
      {
        path: "/",
        title: "Aurora Daily",
        kicker: "Portada",
        standfirst: "Tres piezas cortas para probar pestañas, bloqueador y favoritos.",
        paragraphs: [
          "Aurora es un sitio de demostración dentro de Navegador X. No sale a la red: cada recurso que ves está declarado en el catálogo y el bloqueador puede cancelarlo.",
          "La edición de escritorio carga Chromium de verdad. Esta edición web reproduce el escritorio, el kernel y las herramientas que sí tienen sentido en un navegador anfitrión.",
        ],
        ads: auroraAds,
      },
      {
        path: "/privacidad",
        title: "El bloqueo que se puede contar",
        kicker: "Privacidad",
        standfirst: "Una regla no vale si no deja un contador que puedas mirar.",
        paragraphs: [
          "El motor compara cada URL del documento con patrones de dominio y de ruta. Si coincide y no hay excepción, la solicitud figura como cancelada y el hueco del anuncio no se pinta.",
          "En la edición de escritorio eso ocurre con webRequest, antes de que el bytes lleguen al documento. Aquí el catálogo interno hace el mismo recuento para que puedas verificar el panel.",
          "Los paneles de VPN y de minería siguen siendo demostración de interfaz, igual que en el escritorio: no abren un túnel ni calculan hashes.",
        ],
        ads: [
          { id: "p1", url: "https://ib.adnxs.com/ttj", label: "Impacto lateral" },
          { id: "p2", url: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", label: "Unidad in-article" },
        ],
      },
      {
        path: "/pwa",
        title: "Instalar sin tienda",
        kicker: "Aplicaciones",
        standfirst: "Un manifest basta para abrir una ventana propia.",
        paragraphs: [
          "Cuando una página declara una aplicación instalable, la barra ofrece Instalar. En el escritorio eso crea un acceso y una ventana --app. Aquí abre la misma app sin pestañas ni barra lateral, compartiendo favoritos y bloqueador.",
          "Prueba el directorio en pwa.directory: Notas, Tareas, Reloj y Lector viven en esta sesión.",
        ],
        ads: [{ id: "w1", url: "https://static.ads-twitter.com/uwt.js", label: "Píxel" }],
      },
    ],
    resources: [
      { url: "https://aurora.news/", kind: "document" },
      { url: "https://aurora.news/app.css", kind: "font" },
      { url: "https://ads.doubleclick.net/pagead/aurora", kind: "script" },
      { url: "https://cdn.taboola.com/libtrc/aurora", kind: "script" },
      { url: "https://analytics.google.com/g/collect?tid=aurora", kind: "xhr" },
      { url: "https://ib.adnxs.com/ttj", kind: "image" },
    ],
  },
  {
    id: "docs",
    host: "docs.kernel",
    title: "Docs del kernel",
    blurb: "Arquitectura, proxy y el puente entre interfaz y runtime.",
    accent: "cyan",
    pages: [
      {
        path: "/",
        title: "Kernel de Navegador X",
        kicker: "Documentación",
        standfirst: "Módulos que la interfaz puede inspeccionar, no un sistema operativo aparte.",
        paragraphs: [
          "BrowserKernel guarda pestañas, historial y la pila de cada una. RuntimeScheduler reparte el trabajo de la interfaz. AdblockEngine, ProxySession y DownloadService son servicios del runtime.",
          "En el escritorio el proceso principal es Electron: contextIsolation, sandbox y sin nodeIntegration en el renderer. La clave de un modelo remoto no viaja a la interfaz.",
        ],
        ads: [],
      },
      {
        path: "/arquitectura",
        title: "Arquitectura",
        kicker: "Kernel",
        standfirst: "Una interfaz, un puente y un motor.",
        paragraphs: [
          "La barra, las pestañas y los paneles son la capa de interfaz. Hablan con el kernel mediante acciones concretas: navegar, bloquear, descargar, recordar.",
          "Los esquemas navegador:// y runtime:// no salen de la aplicación. https:// entra al catálogo si el host es conocido; si no, la edición web no incrusta el sitio ajeno.",
        ],
        ads: [],
      },
      {
        path: "/proxy",
        title: "Proxy por sesión",
        kicker: "Red",
        standfirst: "SOCKS5, SOCKS4, HTTP y HTTPS con autenticación en memoria.",
        paragraphs: [
          "El perfil exige esquema, host y puerto. La contraseña no se escribe en el almacén permanente: solo vive en la sesión.",
          "En el escritorio ese perfil se aplica a la partición de la pestaña. En la edición web el perfil se guarda y la barra lo muestra, pero quien conecta es el navegador donde estás ahora.",
        ],
        ads: [],
      },
    ],
    resources: [
      { url: "https://docs.kernel/", kind: "document" },
      { url: "https://docs.kernel/manual.json", kind: "xhr" },
      { url: "https://fonts.gstatic.example/inter.woff2", kind: "font" },
    ],
  },
  {
    id: "pwa",
    host: "pwa.directory",
    title: "Directorio PWA",
    blurb: "Cuatro aplicaciones que puedes instalar en una ventana propia.",
    accent: "violet",
    pages: [
      {
        path: "/",
        title: "Directorio PWA",
        kicker: "Catálogo",
        standfirst: "Elige una app y pulsa Instalar en la barra.",
        paragraphs: [
          "Cada ficha declara nombre, categoría y un manifest simulado. Instalar no descarga un binario: registra la app en esta sesión y la abre sin el cromo del navegador.",
          "Desinstalar la devuelve al directorio. Los datos de Notas y Tareas se quedan aunque cierres la ventana.",
        ],
        ads: [{ id: "d1", url: "https://widget.social.example/embed.js", label: "Widget social" }],
      },
    ],
    resources: [
      { url: "https://pwa.directory/", kind: "document" },
      { url: "https://pwa.directory/manifest.webmanifest", kind: "xhr" },
      { url: "https://widget.social.example/embed.js", kind: "script" },
    ],
  },
  {
    id: "lab",
    host: "lab.trackers",
    title: "Laboratorio de rastreo",
    blurb: "Página hostil a propósito, para ver el bloqueador trabajar.",
    accent: "magenta",
    pages: [
      {
        path: "/",
        title: "Laboratorio de rastreo",
        kicker: "Prueba",
        standfirst: "Esta página está llena de anuncios ajenos. Lo del propio laboratorio sí se ve.",
        paragraphs: [
          "Abre el bloqueador y mira la lista de esta pestaña: lo que viene de otra empresa se para, y lo que sirve el laboratorio sigue.",
          "Si quieres comprobar una dirección suelta, hay una caja arriba del bloqueador. Pega el enlace y te dice si se bloquea, en una frase.",
        ],
        ads: [
          { id: "l1", url: "https://ads.doubleclick.net/pagead/lab", label: "Display" },
          { id: "l2", url: "https://cdn.taboola.com/libtrc/lab", label: "Taboola" },
          { id: "l3", url: "https://securepubads.g.doubleclick.net/gampad", label: "GPT" },
          { id: "l4", url: "https://ib.adnxs.com/tt", label: "AppNexus" },
          { id: "l5", url: "https://static.ads-twitter.com/uwt.js", label: "Twitter ads" },
          { id: "l6", url: "https://www.googleadservices.com/pagead/conversion.js", label: "Conversión" },
          { id: "l7", url: "https://lab.trackers/ads/house.js", label: "Anuncio de la casa" },
        ],
      },
    ],
    resources: [
      { url: "https://lab.trackers/", kind: "document" },
      { url: "https://lab.trackers/app.js", kind: "script" },
      { url: "https://lab.trackers/ads/house.js", kind: "script" },
      { url: "https://ads.doubleclick.net/pagead/lab", kind: "script" },
      { url: "https://securepubads.g.doubleclick.net/gampad/ads", kind: "xhr" },
      { url: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", kind: "script" },
      { url: "https://cdn.taboola.com/libtrc/lab", kind: "script" },
      { url: "https://ib.adnxs.com/tt", kind: "image" },
      { url: "https://static.ads-twitter.com/uwt.js", kind: "script" },
      { url: "https://www.googleadservices.com/pagead/conversion.js", kind: "script" },
      { url: "https://analytics.google.com/g/collect?tid=lab", kind: "xhr" },
      { url: "https://connect.facebook.net/signals/config", kind: "script" },
      { url: "https://pixel.moatads.com/pixel.gif", kind: "image" },
      { url: "https://www.googletagmanager.com/gtm.js", kind: "script" },
      { url: "https://mc.yandex.ru/metrika/tag.js", kind: "script" },
      { url: "https://popads.net/api.js", kind: "script" },
    ],
  },
];

const PAGE_HOSTS: Record<string, { page: PageId; title: string; url: string }> = {
  dashboard: { page: "dashboard", title: "Dashboard", url: "navegador://dashboard" },
  inicio: { page: "home", title: "Navegar", url: "navegador://inicio" },
  home: { page: "home", title: "Navegar", url: "navegador://inicio" },
  navegar: { page: "home", title: "Navegar", url: "navegador://inicio" },
  runtime: { page: "runtime", title: "Runtime OS", url: "runtime://kernel" },
  kernel: { page: "runtime", title: "Runtime OS", url: "runtime://kernel" },
  mercado: { page: "market", title: "Mercado", url: "navegador://mercado" },
  vpn: { page: "vpn", title: "VPN X", url: "navegador://vpn" },
  bloqueador: { page: "blocker", title: "Bloqueador", url: "navegador://bloqueador" },
  blocker: { page: "blocker", title: "Bloqueador", url: "navegador://bloqueador" },
  mineria: { page: "mine", title: "Minería", url: "navegador://mineria" },
  mining: { page: "mine", title: "Minería", url: "navegador://mineria" },
  ia: { page: "ai", title: "IA X", url: "navegador://ia" },
  favoritos: { page: "bookmarks", title: "Favoritos", url: "navegador://favoritos" },
  bookmarks: { page: "bookmarks", title: "Favoritos", url: "navegador://favoritos" },
  historial: { page: "history", title: "Historial", url: "navegador://historial" },
  ajustes: { page: "settings", title: "Ajustes", url: "navegador://ajustes" },
  settings: { page: "settings", title: "Ajustes", url: "navegador://ajustes" },
  acerca: { page: "about", title: "Titularidad", url: "navegador://acerca" },
  about: { page: "about", title: "Titularidad", url: "navegador://acerca" },
};

export const SPEED_DIAL = [
  { label: "Aurora Daily", url: "https://aurora.news/", hint: "Portada" },
  { label: "Privacidad", url: "https://aurora.news/privacidad", hint: "Reportaje" },
  { label: "Kernel", url: "https://docs.kernel/arquitectura", hint: "Docs" },
  { label: "Directorio PWA", url: "https://pwa.directory/", hint: "Instalar" },
  { label: "Laboratorio", url: "https://lab.trackers/", hint: "Bloqueador" },
  { label: "Proxy", url: "https://docs.kernel/proxy", hint: "Red" },
];

export function activeRules(strict: boolean): Rule[] {
  return strict ? [...RULES, ...EXTRA_STRICT] : RULES;
}

export function collectRules(strict: boolean, custom: Rule[], disabled: RuleCategory[]): Rule[] {
  return [...activeRules(strict), ...custom].filter((rule) => !disabled.includes(rule.category));
}

function splitPattern(pattern: string): { exception: boolean; body: string; options: string[] } {
  let raw = pattern.trim();
  const exception = raw.startsWith("@@");
  if (exception) raw = raw.slice(2);
  const dollar = raw.indexOf("$");
  const body = dollar === -1 ? raw : raw.slice(0, dollar);
  const options = dollar === -1 ? [] : raw.slice(dollar + 1).split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
  return { exception, body, options };
}

function hostOf(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

function isThirdParty(requestUrl: string, documentHost: string): boolean {
  const host = hostOf(requestUrl);
  if (!host || !documentHost) return true;
  return host !== documentHost && !host.endsWith(`.${documentHost}`) && !documentHost.endsWith(`.${host}`);
}

function optionsAllow(options: string[], requestUrl: string, documentHost: string): boolean {
  for (const opt of options) {
    if (opt === "third-party" && !isThirdParty(requestUrl, documentHost)) return false;
    if (opt === "~third-party" && isThirdParty(requestUrl, documentHost)) return false;
    if (opt.startsWith("domain=")) {
      const parts = opt.slice("domain=".length).split("|").filter(Boolean);
      let positive = false;
      let positiveHit = false;
      for (const part of parts) {
        const neg = part.startsWith("~");
        const domain = neg ? part.slice(1) : part;
        const hit = documentHost === domain || documentHost.endsWith(`.${domain}`);
        if (neg && hit) return false;
        if (!neg) {
          positive = true;
          if (hit) positiveHit = true;
        }
      }
      if (positive && !positiveHit) return false;
    }
  }
  return true;
}

function isSeparator(char: string | undefined): boolean {
  if (!char) return true;
  return /[^a-z0-9_%.\-]/.test(char);
}

function consume(pat: string, url: string, pos: number, endAnchor: boolean): boolean {
  let i = 0;
  let p = pos;
  while (i < pat.length) {
    const c = pat[i];
    if (c === "*") {
      i += 1;
      let lit = "";
      while (i < pat.length && pat[i] !== "*" && pat[i] !== "^") {
        lit += pat[i];
        i += 1;
      }
      if (!lit) {
        if (i >= pat.length) return true;
        continue;
      }
      const at = url.indexOf(lit, p);
      if (at < 0) return false;
      p = at + lit.length;
      continue;
    }
    if (c === "^") {
      if (!isSeparator(url[p])) return false;
      if (url[p]) p += 1;
      i += 1;
      continue;
    }
    if (url[p] !== c) return false;
    p += 1;
    i += 1;
  }
  return endAnchor ? p === url.length : true;
}

function matchBody(body: string, rawUrl: string): boolean {
  const url = rawUrl.toLowerCase();
  let pat = body.toLowerCase();
  const endAnchor = pat.endsWith("|");
  if (endAnchor) pat = pat.slice(0, -1);
  if (!pat) return false;

  if (pat.startsWith("||")) {
    let host = "";
    let href = url;
    try {
      const parsed = new URL(url);
      host = parsed.hostname;
      href = parsed.href;
    } catch {
      return false;
    }
    pat = pat.slice(2);
    const cut = pat.search(/[\^/*]/);
    const domain = cut === -1 ? pat : pat.slice(0, cut);
    if (!domain || !(host === domain || host.endsWith(`.${domain}`))) return false;
    const rest = cut === -1 ? "" : pat.slice(cut);
    const at = href.indexOf(`://${host}`) ;
    const domainAt = href.indexOf(domain, at === -1 ? 0 : at);
    if (domainAt < 0) return false;
    if (!rest) return endAnchor ? domainAt + domain.length === href.length : true;
    return consume(rest, href, domainAt + domain.length, endAnchor);
  }

  if (pat.startsWith("|")) return consume(pat.slice(1), url, 0, endAnchor);
  const first = pat.split(/[\^*]/)[0];
  if (!first) return consume(pat, url, 0, endAnchor);
  let from = 0;
  while (from <= url.length) {
    const at = url.indexOf(first, from);
    if (at < 0) return false;
    if (consume(pat, url, at, endAnchor)) return true;
    from = at + 1;
  }
  return false;
}

export function ruleMatches(rule: Rule, url: string, documentHost = ""): boolean {
  const parts = splitPattern(rule.pattern);
  if (!optionsAllow(parts.options, url, documentHost)) return false;
  return matchBody(parts.body, url);
}

export type Decision = { blocked: boolean; rule: string | null; exception: string | null };

export function decide(url: string, rules: Rule[], documentHost = "", allowHosts: string[] = []): Decision {
  if (allowHosts.some((host) => documentHost === host || documentHost.endsWith(`.${host}`))) {
    return { blocked: false, rule: null, exception: null };
  }
  let block: string | null = null;
  let exception: string | null = null;
  for (const rule of rules) {
    if (!ruleMatches(rule, url, documentHost)) continue;
    if (splitPattern(rule.pattern).exception) exception = rule.pattern;
    else if (!block) block = rule.pattern;
  }
  return { blocked: Boolean(block) && !exception, rule: block, exception };
}

export function isBlocked(url: string, rules: Rule[], documentHost = "", allowHosts: string[] = []): boolean {
  return decide(url, rules, documentHost, allowHosts).blocked;
}

export type PlainCheck = {
  tone: "block" | "pass" | "pause" | "ask";
  title: string;
  detail: string;
  pattern: string | null;
};

function plainWhy(rule: Rule): string {
  if (rule.category === "ads") return "Es publicidad.";
  if (rule.category === "trackers") return "Sirve para seguirte entre páginas.";
  if (rule.category === "social") return "Es un botón o un medidor de una red social.";
  if (rule.category === "annoyance") return "Es un aviso o una ventana que se cuela.";
  if (rule.category === "custom") return "La bloqueaste tú.";
  return rule.note;
}

export function explainAddress(
  raw: string,
  rules: Rule[],
  opts: { blockerOn: boolean; allowHosts: string[]; pageHost: string },
): PlainCheck {
  const text = raw.trim();
  if (!text) {
    return {
      tone: "ask",
      title: "Prueba una dirección",
      detail: "Pega un enlace o toca un ejemplo. Te digo si se bloquearía.",
      pattern: null,
    };
  }
  const url = /^https?:\/\//i.test(text) ? text : `https://${text}`;
  let host = "";
  try {
    host = new URL(url).hostname;
  } catch {
    return { tone: "ask", title: "No entendí esa dirección", detail: "Prueba con anuncios.ejemplo.com o un enlace completo.", pattern: null };
  }
  const ownSite = SITES.some((site) => host === site.host || host.endsWith(`.${site.host}`));
  const onThisPage = Boolean(opts.pageHost) && (host === opts.pageHost || host.endsWith(`.${opts.pageHost}`));
  const documentHost = ownSite || onThisPage ? host : opts.pageHost || "otra-pagina.example";
  const decision = decide(url, rules, documentHost, opts.allowHosts);
  const hit = rules.find((rule) => rule.pattern === decision.rule);
  const spare = rules.find((rule) => rule.pattern === decision.exception);
  const siteAllowed = opts.allowHosts.some((item) => documentHost === item || documentHost.endsWith(`.${item}`));

  if (!opts.blockerOn) {
    if (decision.blocked && hit) {
      return { tone: "pause", title: "Se bloquearía", detail: `${plainWhy(hit)} Ahora el bloqueador está en pausa.`, pattern: hit.pattern };
    }
    return { tone: "pause", title: "Pasaría igual", detail: "Ni activándolo coincide con la lista.", pattern: null };
  }
  if (siteAllowed) {
    return { tone: "pass", title: "Pasa", detail: "Dejaste este sitio fuera del filtro.", pattern: null };
  }
  if (decision.blocked && hit) {
    return { tone: "block", title: "Se bloquea", detail: plainWhy(hit), pattern: hit.pattern };
  }
  if (spare && decision.rule) {
    return { tone: "pass", title: "Pasa", detail: "Parece publicidad, pero es del propio sitio, así que se deja.", pattern: spare.pattern };
  }
  if (spare) {
    return { tone: "pass", title: "Pasa", detail: "Es un archivo del propio sitio, no de un anunciante.", pattern: null };
  }
  return { tone: "pass", title: "Pasa", detail: "No está en la lista de anuncios ni de rastreo.", pattern: null };
}

function hashMs(url: string): number {
  let h = 0;
  for (let i = 0; i < url.length; i += 1) h = (h * 33 + url.charCodeAt(i)) >>> 0;
  return 8 + (h % 92);
}

export function resourcesFor(resolved: Resolved, strict: boolean): Resource[] {
  if (resolved.kind === "site") {
    const extra: Resource[] = resolved.article.ads.map((ad) => ({
      url: ad.url,
      kind: "script" as const,
    }));
    const merged = [...resolved.site.resources];
    for (const item of extra) {
      if (!merged.some((r) => r.url === item.url)) merged.push(item);
    }
    if (strict && resolved.site.id === "docs") {
      merged.push({ url: "https://widget.social.example/docs.js", kind: "script" });
    }
    return merged;
  }
  if (resolved.kind === "external") {
    return [{ url: resolved.url, kind: "document" }];
  }
  return [
    { url: resolved.url, kind: "document" },
    { url: "navegador://runtime/shell.css", kind: "font" },
  ];
}

export type NetEvent = Resource & { id: string; blocked: boolean; ms: number; rule: string | null };

export function buildLog(
  resolved: Resolved,
  rules: Rule[],
  blockerOn: boolean,
  allowHosts: string[] = [],
): NetEvent[] {
  const documentHost = resolved.kind === "site" ? resolved.site.host : "";
  return resourcesFor(resolved, rules.some((rule) => rule.id.startsWith("e"))).map((resource, index) => {
    const decision = decide(resource.url, rules, documentHost, allowHosts);
    const canFilter = blockerOn && resource.kind !== "document";
    const blocked = canFilter && decision.blocked;
    const spared = canFilter && !decision.blocked && Boolean(decision.exception) && Boolean(decision.rule);
    return {
      ...resource,
      id: `net-${index}-${resource.kind}`,
      blocked,
      rule: blocked ? decision.rule : spared ? decision.exception : null,
      ms: hashMs(resource.url),
    };
  });
}

export function normalizeInput(raw: string): string {
  const text = raw.trim();
  if (!text) return "navegador://inicio";
  if (/^(navegador|navigatorx|runtime):\/\//i.test(text)) {
    return text.replace(/^navigatorx:/i, "navegador:");
  }
  if (/^https?:\/\//i.test(text)) return text;
  if (/^\S+\.\S+$/.test(text) && !text.includes(" ")) return `https://${text}`;
  return `navegador://buscar?q=${encodeURIComponent(text)}`;
}

function findSite(host: string): Site | undefined {
  const name = host.toLowerCase().replace(/\.$/, "");
  return SITES.find((site) => name === site.host || name.endsWith(`.${site.host}`));
}

export function resolveUrl(input: string): Resolved {
  const url = normalizeInput(input);
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { kind: "missing", url, title: "Dirección no válida" };
  }

  const protocol = parsed.protocol.replace(":", "");
  if (protocol === "navegador" || protocol === "runtime") {
    const host = parsed.hostname.toLowerCase();
    if (host === "buscar" || host === "search") {
      const q = parsed.searchParams.get("q")?.trim() ?? "";
      return {
        kind: "search",
        url: `navegador://buscar?q=${encodeURIComponent(q)}`,
        title: q ? `Buscar: ${q}` : "Buscar",
        q,
      };
    }
    const page = PAGE_HOSTS[host];
    if (!page) return { kind: "missing", url, title: "Página interna no encontrada" };
    return { kind: "page", url: page.url, title: page.title, page: page.page };
  }

  if (protocol === "http" || protocol === "https") {
    const site = findSite(parsed.hostname);
    if (!site) {
      return { kind: "external", url: parsed.toString(), title: parsed.hostname || "Sitio externo" };
    }
    const path = parsed.pathname || "/";
    const article =
      site.pages.find((page) => page.path === path) ??
      site.pages.find((page) => page.path === "/") ??
      site.pages[0];
    if (!article || (path !== "/" && path !== article.path && article.path === "/")) {
      return { kind: "missing", url: parsed.toString(), title: "No está en el catálogo" };
    }
    const canonical = `https://${site.host}${article.path === "/" ? "/" : article.path}`;
    return { kind: "site", url: canonical, title: article.title, site, article };
  }

  return { kind: "missing", url, title: "Esquema no soportado" };
}

export type SearchHit = { title: string; url: string; blurb: string; kicker: string };

export function searchCatalog(q: string): SearchHit[] {
  const needle = q.trim().toLowerCase();
  const hits: SearchHit[] = [];
  const pages: SearchHit[] = [
    { title: "Dashboard", url: "navegador://dashboard", blurb: "Estado del runtime, accesos y actividad.", kicker: "Interno" },
    { title: "Navegar", url: "navegador://inicio", blurb: "Buscador y accesos directos.", kicker: "Interno" },
    { title: "Runtime OS", url: "runtime://kernel", blurb: "Módulos del kernel y scheduler.", kicker: "Interno" },
    { title: "Bloqueador", url: "navegador://bloqueador", blurb: "Reglas, contador y bitácora de la página.", kicker: "Interno" },
    { title: "VPN X", url: "navegador://vpn", blurb: "Nodos de demostración.", kicker: "Interno" },
    { title: "Mercado", url: "navegador://mercado", blurb: "Extensiones de la sesión.", kicker: "Interno" },
    { title: "IA X", url: "navegador://ia", blurb: "Motor local de la sesión.", kicker: "Interno" },
    { title: "Favoritos", url: "navegador://favoritos", blurb: "Marcadores guardados en este navegador.", kicker: "Interno" },
    { title: "Ajustes", url: "navegador://ajustes", blurb: "Tema, proxy e inicio.", kicker: "Interno" },
    { title: "Titularidad", url: "navegador://acerca", blurb: "Autor, licencia y versión.", kicker: "Interno" },
  ];
  for (const site of SITES) {
    hits.push({
      title: site.title,
      url: `https://${site.host}/`,
      blurb: site.blurb,
      kicker: site.host,
    });
    for (const article of site.pages) {
      if (article.path === "/") continue;
      hits.push({
        title: article.title,
        url: `https://${site.host}${article.path}`,
        blurb: article.standfirst,
        kicker: site.host,
      });
    }
  }
  hits.push(...pages);
  if (!needle) return hits.slice(0, 8);
  return hits.filter((hit) => `${hit.title} ${hit.blurb} ${hit.url}`.toLowerCase().includes(needle));
}

export function downloadBody(kind: string): { filename: string; text: string } {
  if (kind === "rules") {
    const lines = RULES.map((rule) => `${rule.pattern}  # ${rule.note}`);
    return {
      filename: "navegador-x-reglas.txt",
      text: `Navegador X ${VERSION}\nReglas del bloqueador\n\n${lines.join("\n")}\n`,
    };
  }
  if (kind === "arquitectura") {
    return {
      filename: "arquitectura-kernel.txt",
      text: "Navegador X — arquitectura\n\nInterfaz, kernel y servicios (bloqueador, proxy, descargas, IA local).\nLos esquemas navegador:// y runtime:// no abandonan la aplicación.\n",
    };
  }
  return {
    filename: "informe-privacidad.txt",
    text: "Navegador X — informe de la sesión web\n\nEl bloqueador filtra el catálogo interno.\nVPN y minería son paneles de demostración.\nEl proxy se recuerda, pero no reescribe el tráfico del navegador anfitrión.\n",
  };
}

export const MODULES = [
  { id: "kernel", name: "BrowserKernel", detail: "Pestañas, pilas e historial" },
  { id: "sched", name: "RuntimeScheduler", detail: "Turnos de la interfaz" },
  { id: "ads", name: "AdblockEngine", detail: "Reglas y contadores" },
  { id: "proxy", name: "ProxySession", detail: "Perfil por sesión" },
  { id: "down", name: "DownloadService", detail: "Archivos de la sesión" },
  { id: "store", name: "SessionStore", detail: "Favoritos en este dispositivo" },
  { id: "ai", name: "Cortex local", detail: "Respuestas sin red" },
];
