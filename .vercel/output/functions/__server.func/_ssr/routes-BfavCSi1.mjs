import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as ArrowLeft, C as Download, D as Check, E as Compass, O as Ban, S as Flame, T as Copy, _ as Lock, a as Store, b as History, c as Shield, d as RotateCw, f as Plus, g as Menu, h as Moon, i as Sun, k as ArrowRight, l as Settings, m as Pickaxe, o as Star, p as Pin, r as Trash2, s as Sparkles, t as X, u as Scan, v as LayoutDashboard, w as Cpu, x as Globe, y as Info } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BfavCSi1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var VERSION = "0.3.3-alpha";
var CATEGORIES = [
	{
		id: "ads",
		label: "Anuncios"
	},
	{
		id: "trackers",
		label: "Rastreo"
	},
	{
		id: "social",
		label: "Social"
	},
	{
		id: "annoyance",
		label: "Molestias"
	},
	{
		id: "exception",
		label: "Excepciones"
	}
];
function pack(category, prefix, rows) {
	return rows.map(([pattern, note], index) => ({
		id: `${prefix}${index + 1}`,
		pattern,
		note,
		category
	}));
}
var RULES = [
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
		["*/adserver/*", "Ruta de adserver"]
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
		["||optimizely.com^", "Experimentos"]
	]),
	...pack("social", "s", [
		["||facebook.net^", "Píxel social"],
		["||connect.facebook.net^", "SDK social"],
		["||platform.twitter.com^", "Widget social"],
		["||snap.licdn.com^", "Píxel profesional"],
		["||analytics.tiktok.com^", "Píxel"],
		["||sc-static.net^", "Píxel"],
		["||widget.social.example^", "Widget de demostración"]
	]),
	...pack("annoyance", "n", [
		["||popads.net^", "Pop-up"],
		["||popcash.net^", "Pop-under"],
		["||propellerads.com^", "Interstitial"],
		["||exoclick.com^", "Red emergente"],
		["||onesignal.com^", "Avisos push"],
		["||juicyads.com^", "Anuncios invasivos"]
	]),
	{
		id: "x1",
		pattern: "@@||lab.trackers^$~third-party",
		note: "El laboratorio: sus propios recursos sí pasan",
		category: "exception"
	}
];
var EXTRA_STRICT = [{
	id: "e1",
	pattern: "||fonts.gstatic.example^",
	note: "Modo estricto: terceros decorativos",
	category: "annoyance"
}, {
	id: "e2",
	pattern: "||widget.social.example^$third-party",
	note: "Modo estricto: widgets sociales",
	category: "social"
}];
var PWAS = [
	{
		id: "notas",
		name: "Notas X",
		summary: "Bloc de notas que vive en esta sesión, sin cuenta.",
		category: "Productividad"
	},
	{
		id: "tareas",
		name: "Tareas X",
		summary: "Lista corta con hechos y pendientes.",
		category: "Productividad"
	},
	{
		id: "reloj",
		name: "Reloj orbital",
		summary: "Reloj de escritorio con la hora local.",
		category: "Utilidad"
	},
	{
		id: "lector",
		name: "Lector",
		summary: "Abre tus favoritos en una ventana sin pestañas.",
		category: "Lectura"
	}
];
var EXTENSIONS = [
	{
		id: "strict",
		name: "Escudo estricto",
		summary: "Suma reglas contra widgets sociales y recursos decorativos de terceros."
	},
	{
		id: "focus",
		name: "Modo enfoque",
		summary: "La página de inicio enseña solo el buscador y los accesos directos."
	},
	{
		id: "latency",
		name: "Latencia siempre",
		summary: "Deja el tiempo de carga visible en la barra de estado."
	}
];
var VPN_NODES = [
	{
		id: "mad",
		city: "Madrid",
		country: "España",
		ms: 18
	},
	{
		id: "sao",
		city: "São Paulo",
		country: "Brasil",
		ms: 142
	},
	{
		id: "fra",
		city: "Fráncfort",
		country: "Alemania",
		ms: 36
	},
	{
		id: "tyo",
		city: "Tokio",
		country: "Japón",
		ms: 214
	},
	{
		id: "lis",
		city: "Lisboa",
		country: "Portugal",
		ms: 27
	}
];
var SITES = [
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
				paragraphs: ["Aurora es un sitio de demostración dentro de Navegador X. No sale a la red: cada recurso que ves está declarado en el catálogo y el bloqueador puede cancelarlo.", "La edición de escritorio carga Chromium de verdad. Esta edición web reproduce el escritorio, el kernel y las herramientas que sí tienen sentido en un navegador anfitrión."],
				ads: [{
					id: "a1",
					url: "https://ads.doubleclick.net/pagead/aurora",
					label: "Banner superior"
				}, {
					id: "a2",
					url: "https://cdn.taboola.com/libtrc/aurora",
					label: "Recomendados de pago"
				}]
			},
			{
				path: "/privacidad",
				title: "El bloqueo que se puede contar",
				kicker: "Privacidad",
				standfirst: "Una regla no vale si no deja un contador que puedas mirar.",
				paragraphs: [
					"El motor compara cada URL del documento con patrones de dominio y de ruta. Si coincide y no hay excepción, la solicitud figura como cancelada y el hueco del anuncio no se pinta.",
					"En la edición de escritorio eso ocurre con webRequest, antes de que el bytes lleguen al documento. Aquí el catálogo interno hace el mismo recuento para que puedas verificar el panel.",
					"Los paneles de VPN y de minería siguen siendo demostración de interfaz, igual que en el escritorio: no abren un túnel ni calculan hashes."
				],
				ads: [{
					id: "p1",
					url: "https://ib.adnxs.com/ttj",
					label: "Impacto lateral"
				}, {
					id: "p2",
					url: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js",
					label: "Unidad in-article"
				}]
			},
			{
				path: "/pwa",
				title: "Instalar sin tienda",
				kicker: "Aplicaciones",
				standfirst: "Un manifest basta para abrir una ventana propia.",
				paragraphs: ["Cuando una página declara una aplicación instalable, la barra ofrece Instalar. En el escritorio eso crea un acceso y una ventana --app. Aquí abre la misma app sin pestañas ni barra lateral, compartiendo favoritos y bloqueador.", "Prueba el directorio en pwa.directory: Notas, Tareas, Reloj y Lector viven en esta sesión."],
				ads: [{
					id: "w1",
					url: "https://static.ads-twitter.com/uwt.js",
					label: "Píxel"
				}]
			}
		],
		resources: [
			{
				url: "https://aurora.news/",
				kind: "document"
			},
			{
				url: "https://aurora.news/app.css",
				kind: "font"
			},
			{
				url: "https://ads.doubleclick.net/pagead/aurora",
				kind: "script"
			},
			{
				url: "https://cdn.taboola.com/libtrc/aurora",
				kind: "script"
			},
			{
				url: "https://analytics.google.com/g/collect?tid=aurora",
				kind: "xhr"
			},
			{
				url: "https://ib.adnxs.com/ttj",
				kind: "image"
			}
		]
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
				paragraphs: ["BrowserKernel guarda pestañas, historial y la pila de cada una. RuntimeScheduler reparte el trabajo de la interfaz. AdblockEngine, ProxySession y DownloadService son servicios del runtime.", "En el escritorio el proceso principal es Electron: contextIsolation, sandbox y sin nodeIntegration en el renderer. La clave de un modelo remoto no viaja a la interfaz."],
				ads: []
			},
			{
				path: "/arquitectura",
				title: "Arquitectura",
				kicker: "Kernel",
				standfirst: "Una interfaz, un puente y un motor.",
				paragraphs: ["La barra, las pestañas y los paneles son la capa de interfaz. Hablan con el kernel mediante acciones concretas: navegar, bloquear, descargar, recordar.", "Los esquemas navegador:// y runtime:// no salen de la aplicación. https:// entra al catálogo si el host es conocido; si no, la edición web no incrusta el sitio ajeno."],
				ads: []
			},
			{
				path: "/proxy",
				title: "Proxy por sesión",
				kicker: "Red",
				standfirst: "SOCKS5, SOCKS4, HTTP y HTTPS con autenticación en memoria.",
				paragraphs: ["El perfil exige esquema, host y puerto. La contraseña no se escribe en el almacén permanente: solo vive en la sesión.", "En el escritorio ese perfil se aplica a la partición de la pestaña. En la edición web el perfil se guarda y la barra lo muestra, pero quien conecta es el navegador donde estás ahora."],
				ads: []
			}
		],
		resources: [
			{
				url: "https://docs.kernel/",
				kind: "document"
			},
			{
				url: "https://docs.kernel/manual.json",
				kind: "xhr"
			},
			{
				url: "https://fonts.gstatic.example/inter.woff2",
				kind: "font"
			}
		]
	},
	{
		id: "pwa",
		host: "pwa.directory",
		title: "Directorio PWA",
		blurb: "Cuatro aplicaciones que puedes instalar en una ventana propia.",
		accent: "violet",
		pages: [{
			path: "/",
			title: "Directorio PWA",
			kicker: "Catálogo",
			standfirst: "Elige una app y pulsa Instalar en la barra.",
			paragraphs: ["Cada ficha declara nombre, categoría y un manifest simulado. Instalar no descarga un binario: registra la app en esta sesión y la abre sin el cromo del navegador.", "Desinstalar la devuelve al directorio. Los datos de Notas y Tareas se quedan aunque cierres la ventana."],
			ads: [{
				id: "d1",
				url: "https://widget.social.example/embed.js",
				label: "Widget social"
			}]
		}],
		resources: [
			{
				url: "https://pwa.directory/",
				kind: "document"
			},
			{
				url: "https://pwa.directory/manifest.webmanifest",
				kind: "xhr"
			},
			{
				url: "https://widget.social.example/embed.js",
				kind: "script"
			}
		]
	},
	{
		id: "lab",
		host: "lab.trackers",
		title: "Laboratorio de rastreo",
		blurb: "Página hostil a propósito, para ver el bloqueador trabajar.",
		accent: "magenta",
		pages: [{
			path: "/",
			title: "Laboratorio de rastreo",
			kicker: "Prueba",
			standfirst: "Terceros cancelados. Lo que sirve el propio laboratorio pasa por la excepción.",
			paragraphs: ["Cada solicitud se compara con el dominio del documento. Una regla con $third-party solo cuenta si el host es otro. La excepción @@||lab.trackers^$~third-party deja pasar app.js y el anuncio de la casa.", "Una regla de ruta como */ads/* sí vería ese anuncio propio, pero la excepción gana. El resto —exchanges, píxeles y métricas— queda cancelado, y la bitácora dice qué regla lo hizo."],
			ads: [
				{
					id: "l1",
					url: "https://ads.doubleclick.net/pagead/lab",
					label: "Display"
				},
				{
					id: "l2",
					url: "https://cdn.taboola.com/libtrc/lab",
					label: "Taboola"
				},
				{
					id: "l3",
					url: "https://securepubads.g.doubleclick.net/gampad",
					label: "GPT"
				},
				{
					id: "l4",
					url: "https://ib.adnxs.com/tt",
					label: "AppNexus"
				},
				{
					id: "l5",
					url: "https://static.ads-twitter.com/uwt.js",
					label: "Twitter ads"
				},
				{
					id: "l6",
					url: "https://www.googleadservices.com/pagead/conversion.js",
					label: "Conversión"
				},
				{
					id: "l7",
					url: "https://lab.trackers/ads/house.js",
					label: "Anuncio de la casa"
				}
			]
		}],
		resources: [
			{
				url: "https://lab.trackers/",
				kind: "document"
			},
			{
				url: "https://lab.trackers/app.js",
				kind: "script"
			},
			{
				url: "https://lab.trackers/ads/house.js",
				kind: "script"
			},
			{
				url: "https://ads.doubleclick.net/pagead/lab",
				kind: "script"
			},
			{
				url: "https://securepubads.g.doubleclick.net/gampad/ads",
				kind: "xhr"
			},
			{
				url: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js",
				kind: "script"
			},
			{
				url: "https://cdn.taboola.com/libtrc/lab",
				kind: "script"
			},
			{
				url: "https://ib.adnxs.com/tt",
				kind: "image"
			},
			{
				url: "https://static.ads-twitter.com/uwt.js",
				kind: "script"
			},
			{
				url: "https://www.googleadservices.com/pagead/conversion.js",
				kind: "script"
			},
			{
				url: "https://analytics.google.com/g/collect?tid=lab",
				kind: "xhr"
			},
			{
				url: "https://connect.facebook.net/signals/config",
				kind: "script"
			},
			{
				url: "https://pixel.moatads.com/pixel.gif",
				kind: "image"
			},
			{
				url: "https://www.googletagmanager.com/gtm.js",
				kind: "script"
			},
			{
				url: "https://mc.yandex.ru/metrika/tag.js",
				kind: "script"
			},
			{
				url: "https://popads.net/api.js",
				kind: "script"
			}
		]
	}
];
var PAGE_HOSTS = {
	dashboard: {
		page: "dashboard",
		title: "Dashboard",
		url: "navegador://dashboard"
	},
	inicio: {
		page: "home",
		title: "Navegar",
		url: "navegador://inicio"
	},
	home: {
		page: "home",
		title: "Navegar",
		url: "navegador://inicio"
	},
	navegar: {
		page: "home",
		title: "Navegar",
		url: "navegador://inicio"
	},
	runtime: {
		page: "runtime",
		title: "Runtime OS",
		url: "runtime://kernel"
	},
	kernel: {
		page: "runtime",
		title: "Runtime OS",
		url: "runtime://kernel"
	},
	mercado: {
		page: "market",
		title: "Mercado",
		url: "navegador://mercado"
	},
	vpn: {
		page: "vpn",
		title: "VPN X",
		url: "navegador://vpn"
	},
	bloqueador: {
		page: "blocker",
		title: "Bloqueador",
		url: "navegador://bloqueador"
	},
	blocker: {
		page: "blocker",
		title: "Bloqueador",
		url: "navegador://bloqueador"
	},
	mineria: {
		page: "mine",
		title: "Minería",
		url: "navegador://mineria"
	},
	mining: {
		page: "mine",
		title: "Minería",
		url: "navegador://mineria"
	},
	ia: {
		page: "ai",
		title: "IA X",
		url: "navegador://ia"
	},
	favoritos: {
		page: "bookmarks",
		title: "Favoritos",
		url: "navegador://favoritos"
	},
	bookmarks: {
		page: "bookmarks",
		title: "Favoritos",
		url: "navegador://favoritos"
	},
	historial: {
		page: "history",
		title: "Historial",
		url: "navegador://historial"
	},
	ajustes: {
		page: "settings",
		title: "Ajustes",
		url: "navegador://ajustes"
	},
	settings: {
		page: "settings",
		title: "Ajustes",
		url: "navegador://ajustes"
	},
	acerca: {
		page: "about",
		title: "Titularidad",
		url: "navegador://acerca"
	},
	about: {
		page: "about",
		title: "Titularidad",
		url: "navegador://acerca"
	}
};
var SPEED_DIAL = [
	{
		label: "Aurora Daily",
		url: "https://aurora.news/",
		hint: "Portada"
	},
	{
		label: "Privacidad",
		url: "https://aurora.news/privacidad",
		hint: "Reportaje"
	},
	{
		label: "Kernel",
		url: "https://docs.kernel/arquitectura",
		hint: "Docs"
	},
	{
		label: "Directorio PWA",
		url: "https://pwa.directory/",
		hint: "Instalar"
	},
	{
		label: "Laboratorio",
		url: "https://lab.trackers/",
		hint: "Bloqueador"
	},
	{
		label: "Proxy",
		url: "https://docs.kernel/proxy",
		hint: "Red"
	}
];
function activeRules(strict) {
	return strict ? [...RULES, ...EXTRA_STRICT] : RULES;
}
function collectRules(strict, custom, disabled) {
	return [...activeRules(strict), ...custom].filter((rule) => !disabled.includes(rule.category));
}
function splitPattern(pattern) {
	let raw = pattern.trim();
	const exception = raw.startsWith("@@");
	if (exception) raw = raw.slice(2);
	const dollar = raw.indexOf("$");
	return {
		exception,
		body: dollar === -1 ? raw : raw.slice(0, dollar),
		options: dollar === -1 ? [] : raw.slice(dollar + 1).split(",").map((item) => item.trim().toLowerCase()).filter(Boolean)
	};
}
function hostOf(url) {
	try {
		return new URL(url).hostname;
	} catch {
		return "";
	}
}
function isThirdParty(requestUrl, documentHost) {
	const host = hostOf(requestUrl);
	if (!host || !documentHost) return true;
	return host !== documentHost && !host.endsWith(`.${documentHost}`) && !documentHost.endsWith(`.${host}`);
}
function optionsAllow(options, requestUrl, documentHost) {
	for (const opt of options) {
		if (opt === "third-party" && !isThirdParty(requestUrl, documentHost)) return false;
		if (opt === "~third-party" && isThirdParty(requestUrl, documentHost)) return false;
		if (opt.startsWith("domain=")) {
			const parts = opt.slice(7).split("|").filter(Boolean);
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
function isSeparator(char) {
	if (!char) return true;
	return /[^a-z0-9_%.\-]/.test(char);
}
function consume(pat, url, pos, endAnchor) {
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
function matchBody(body, rawUrl) {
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
		const at = href.indexOf(`://${host}`);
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
function ruleMatches(rule, url, documentHost = "") {
	const parts = splitPattern(rule.pattern);
	if (!optionsAllow(parts.options, url, documentHost)) return false;
	return matchBody(parts.body, url);
}
function decide(url, rules, documentHost = "", allowHosts = []) {
	if (allowHosts.some((host) => documentHost === host || documentHost.endsWith(`.${host}`))) return {
		blocked: false,
		rule: null,
		exception: null
	};
	let block = null;
	let exception = null;
	for (const rule of rules) {
		if (!ruleMatches(rule, url, documentHost)) continue;
		if (splitPattern(rule.pattern).exception) exception = rule.pattern;
		else if (!block) block = rule.pattern;
	}
	return {
		blocked: Boolean(block) && !exception,
		rule: block,
		exception
	};
}
function isBlocked(url, rules, documentHost = "", allowHosts = []) {
	return decide(url, rules, documentHost, allowHosts).blocked;
}
function hashMs(url) {
	let h = 0;
	for (let i = 0; i < url.length; i += 1) h = h * 33 + url.charCodeAt(i) >>> 0;
	return 8 + h % 92;
}
function resourcesFor(resolved, strict) {
	if (resolved.kind === "site") {
		const extra = resolved.article.ads.map((ad) => ({
			url: ad.url,
			kind: "script"
		}));
		const merged = [...resolved.site.resources];
		for (const item of extra) if (!merged.some((r) => r.url === item.url)) merged.push(item);
		if (strict && resolved.site.id === "docs") merged.push({
			url: "https://widget.social.example/docs.js",
			kind: "script"
		});
		return merged;
	}
	if (resolved.kind === "external") return [{
		url: resolved.url,
		kind: "document"
	}];
	return [{
		url: resolved.url,
		kind: "document"
	}, {
		url: "navegador://runtime/shell.css",
		kind: "font"
	}];
}
function buildLog(resolved, rules, blockerOn, allowHosts = []) {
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
			ms: hashMs(resource.url)
		};
	});
}
function normalizeInput(raw) {
	const text = raw.trim();
	if (!text) return "navegador://inicio";
	if (/^(navegador|navigatorx|runtime):\/\//i.test(text)) return text.replace(/^navigatorx:/i, "navegador:");
	if (/^https?:\/\//i.test(text)) return text;
	if (/^\S+\.\S+$/.test(text) && !text.includes(" ")) return `https://${text}`;
	return `navegador://buscar?q=${encodeURIComponent(text)}`;
}
function findSite(host) {
	const name = host.toLowerCase().replace(/\.$/, "");
	return SITES.find((site) => name === site.host || name.endsWith(`.${site.host}`));
}
function resolveUrl(input) {
	const url = normalizeInput(input);
	let parsed;
	try {
		parsed = new URL(url);
	} catch {
		return {
			kind: "missing",
			url,
			title: "Dirección no válida"
		};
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
				q
			};
		}
		const page = PAGE_HOSTS[host];
		if (!page) return {
			kind: "missing",
			url,
			title: "Página interna no encontrada"
		};
		return {
			kind: "page",
			url: page.url,
			title: page.title,
			page: page.page
		};
	}
	if (protocol === "http" || protocol === "https") {
		const site = findSite(parsed.hostname);
		if (!site) return {
			kind: "external",
			url: parsed.toString(),
			title: parsed.hostname || "Sitio externo"
		};
		const path = parsed.pathname || "/";
		const article = site.pages.find((page) => page.path === path) ?? site.pages.find((page) => page.path === "/") ?? site.pages[0];
		if (!article || path !== "/" && path !== article.path && article.path === "/") return {
			kind: "missing",
			url: parsed.toString(),
			title: "No está en el catálogo"
		};
		return {
			kind: "site",
			url: `https://${site.host}${article.path === "/" ? "/" : article.path}`,
			title: article.title,
			site,
			article
		};
	}
	return {
		kind: "missing",
		url,
		title: "Esquema no soportado"
	};
}
function searchCatalog(q) {
	const needle = q.trim().toLowerCase();
	const hits = [];
	const pages = [
		{
			title: "Dashboard",
			url: "navegador://dashboard",
			blurb: "Estado del runtime, accesos y actividad.",
			kicker: "Interno"
		},
		{
			title: "Navegar",
			url: "navegador://inicio",
			blurb: "Buscador y accesos directos.",
			kicker: "Interno"
		},
		{
			title: "Runtime OS",
			url: "runtime://kernel",
			blurb: "Módulos del kernel y scheduler.",
			kicker: "Interno"
		},
		{
			title: "Bloqueador",
			url: "navegador://bloqueador",
			blurb: "Reglas, contador y bitácora de la página.",
			kicker: "Interno"
		},
		{
			title: "VPN X",
			url: "navegador://vpn",
			blurb: "Nodos de demostración.",
			kicker: "Interno"
		},
		{
			title: "Mercado",
			url: "navegador://mercado",
			blurb: "Extensiones de la sesión.",
			kicker: "Interno"
		},
		{
			title: "IA X",
			url: "navegador://ia",
			blurb: "Motor local de la sesión.",
			kicker: "Interno"
		},
		{
			title: "Favoritos",
			url: "navegador://favoritos",
			blurb: "Marcadores guardados en este navegador.",
			kicker: "Interno"
		},
		{
			title: "Ajustes",
			url: "navegador://ajustes",
			blurb: "Tema, proxy e inicio.",
			kicker: "Interno"
		},
		{
			title: "Titularidad",
			url: "navegador://acerca",
			blurb: "Autor, licencia y versión.",
			kicker: "Interno"
		}
	];
	for (const site of SITES) {
		hits.push({
			title: site.title,
			url: `https://${site.host}/`,
			blurb: site.blurb,
			kicker: site.host
		});
		for (const article of site.pages) {
			if (article.path === "/") continue;
			hits.push({
				title: article.title,
				url: `https://${site.host}${article.path}`,
				blurb: article.standfirst,
				kicker: site.host
			});
		}
	}
	hits.push(...pages);
	if (!needle) return hits.slice(0, 8);
	return hits.filter((hit) => `${hit.title} ${hit.blurb} ${hit.url}`.toLowerCase().includes(needle));
}
function downloadBody(kind) {
	if (kind === "rules") return {
		filename: "navegador-x-reglas.txt",
		text: `Navegador X ${VERSION}\nReglas del bloqueador\n\n${RULES.map((rule) => `${rule.pattern}  # ${rule.note}`).join("\n")}\n`
	};
	if (kind === "arquitectura") return {
		filename: "arquitectura-kernel.txt",
		text: "Navegador X — arquitectura\n\nInterfaz, kernel y servicios (bloqueador, proxy, descargas, IA local).\nLos esquemas navegador:// y runtime:// no abandonan la aplicación.\n"
	};
	return {
		filename: "informe-privacidad.txt",
		text: "Navegador X — informe de la sesión web\n\nEl bloqueador filtra el catálogo interno.\nVPN y minería son paneles de demostración.\nEl proxy se recuerda, pero no reescribe el tráfico del navegador anfitrión.\n"
	};
}
var MODULES = [
	{
		id: "kernel",
		name: "BrowserKernel",
		detail: "Pestañas, pilas e historial"
	},
	{
		id: "sched",
		name: "RuntimeScheduler",
		detail: "Turnos de la interfaz"
	},
	{
		id: "ads",
		name: "AdblockEngine",
		detail: "Reglas y contadores"
	},
	{
		id: "proxy",
		name: "ProxySession",
		detail: "Perfil por sesión"
	},
	{
		id: "down",
		name: "DownloadService",
		detail: "Archivos de la sesión"
	},
	{
		id: "store",
		name: "SessionStore",
		detail: "Favoritos en este dispositivo"
	},
	{
		id: "ai",
		name: "Cortex local",
		detail: "Respuestas sin red"
	}
];
var STORAGE_KEY = "navegador-x-session-v1";
var DEFAULT_BOOKMARKS = [
	{
		id: "bm-aurora",
		url: "https://aurora.news/",
		title: "Aurora Daily",
		category: "Noticias",
		at: 176e10
	},
	{
		id: "bm-docs",
		url: "https://docs.kernel/arquitectura",
		title: "Arquitectura del kernel",
		category: "Docs",
		at: 1760000001e3
	},
	{
		id: "bm-pwa",
		url: "https://pwa.directory/",
		title: "Directorio PWA",
		category: "Apps",
		at: 1760000002e3
	}
];
function defaultTab() {
	return {
		id: "tab-home",
		url: "navegador://dashboard",
		title: "Dashboard",
		pinned: false,
		blocked: 0
	};
}
function normalizeTab(tab) {
	return {
		id: tab.id,
		url: tab.url,
		title: tab.title || "Pestaña",
		pinned: Boolean(tab.pinned),
		blocked: Number(tab.blocked) || 0
	};
}
var seq = 1;
function uid(prefix) {
	seq += 1;
	return `${prefix}-${Date.now().toString(36)}-${seq}`;
}
var navToken = 0;
var timers = /* @__PURE__ */ new Map();
function stackOf(stacks, id, url) {
	return stacks[id] ?? {
		entries: [url],
		index: 0
	};
}
function persistable(state) {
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
		proxy: {
			...state.proxy,
			password: ""
		},
		vpnNode: state.vpnNode,
		extensions: state.extensions,
		installed: state.installed,
		notes: state.notes,
		tasks: state.tasks,
		messages: state.messages.slice(-40)
	};
}
function rulesFor(state) {
	return collectRules(state.extensions.includes("strict"), state.customRules, state.disabledCategories);
}
function applyNavigation(state, input, mode) {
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
	const historyItem = {
		id: uid("h"),
		url: resolved.url,
		title: resolved.title,
		at: Date.now()
	};
	const sameAsLast = state.history[0]?.url === resolved.url;
	return {
		tabs: state.tabs.map((item) => item.id === tab.id ? {
			...item,
			url: resolved.url,
			title: resolved.title
		} : item),
		stacks: {
			...state.stacks,
			[tab.id]: {
				entries,
				index
			}
		},
		history: sameAsLast ? state.history : [historyItem, ...state.history].slice(0, 80),
		loading: true,
		loadMs: null,
		requestLog: [],
		notice: null,
		querySeed: resolved.url
	};
}
function finishLoad(token, resolved, tabId) {
	const started = performance.now();
	window.setTimeout(() => {
		if (token !== navToken) return;
		const state = useBrowser.getState();
		if (!state.tabs.some((tab) => tab.id === tabId)) return;
		const log = buildLog(resolved, rulesFor(state), state.blockerOn, state.allowHosts);
		const blocked = log.filter((item) => item.blocked).length;
		const ms = Math.max(1, Math.round(performance.now() - started));
		useBrowser.setState({
			tabs: state.tabs.map((tab) => tab.id === tabId ? {
				...tab,
				blocked
			} : tab),
			logs: {
				...state.logs,
				[tabId]: log
			},
			loadTimes: {
				...state.loadTimes,
				[tabId]: ms
			},
			blockedTotal: state.blockedTotal + blocked,
			...state.activeId === tabId ? {
				loading: false,
				loadMs: ms,
				requestLog: log
			} : {}
		});
	}, 280);
}
function beginLoad(tabId, resolved) {
	navToken += 1;
	finishLoad(navToken, resolved, tabId);
}
function bootLoad() {
	if (typeof window === "undefined") return;
	const state = useBrowser.getState();
	const tab = state.tabs.find((item) => item.id === state.activeId) ?? state.tabs[0];
	beginLoad(tab.id, resolveUrl(tab?.url ?? "navegador://dashboard"));
}
var initialTab = defaultTab();
var useBrowser = create((set, get) => ({
	hydrated: false,
	theme: "dark",
	home: "navegador://dashboard",
	tabs: [initialTab],
	activeId: initialTab.id,
	stacks: { [initialTab.id]: {
		entries: [initialTab.url],
		index: 0
	} },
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
	proxy: {
		enabled: false,
		scheme: "socks5",
		host: "",
		port: "1080",
		user: "",
		password: ""
	},
	vpnNode: null,
	mineSim: false,
	extensions: [],
	installed: [],
	notes: "",
	tasks: [{
		id: "task-seed-1",
		text: "Abrir el laboratorio de rastreo",
		done: false
	}, {
		id: "task-seed-2",
		text: "Instalar Notas X",
		done: false
	}],
	messages: [{
		id: "msg-seed",
		role: "assistant",
		text: "Soy el motor local de IA X. Puedo resumir la página abierta, marcarla o decirte qué canceló el bloqueador. No salgo a la red."
	}],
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
				const data = JSON.parse(raw);
				const tabs = (Array.isArray(data.tabs) && data.tabs.length > 0 ? data.tabs : [initialTab]).map(normalizeTab);
				const activeId = tabs.some((tab) => tab.id === data.activeId) ? data.activeId : tabs[0].id;
				const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];
				set({
					...data,
					tabs,
					activeId,
					stacks: data.stacks ?? { [active.id]: {
						entries: [active.url],
						index: 0
					} },
					bookmarks: data.bookmarks ?? DEFAULT_BOOKMARKS,
					history: data.history ?? [],
					downloads: (data.downloads ?? []).map((item) => item.status === "active" ? {
						...item,
						status: "paused"
					} : item),
					proxy: {
						enabled: false,
						scheme: "socks5",
						host: "",
						port: "1080",
						user: "",
						...data.proxy,
						password: ""
					},
					messages: data.messages ?? get().messages,
					closedTabs: data.closedTabs ?? [],
					customRules: data.customRules ?? [],
					disabledCategories: data.disabledCategories ?? [],
					allowHosts: data.allowHosts ?? [],
					logs: {},
					loadTimes: {},
					querySeed: active.url,
					hydrated: true,
					loading: false
				});
				beginLoad(active.id, resolveUrl(active.url));
				return;
			}
		} catch {}
		set({ hydrated: true });
		bootLoad();
	},
	go: (input, mode = "push") => {
		const state = get();
		const next = applyNavigation(state, input, mode);
		const tabId = state.activeId;
		set({
			...next,
			menuOpen: false
		});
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
			stacks: {
				...state.stacks,
				[state.activeId]: {
					...stack,
					index
				}
			},
			tabs: state.tabs.map((tab) => tab.id === state.activeId ? {
				...tab,
				url: resolved.url,
				title: resolved.title
			} : tab),
			loading: true,
			querySeed: resolved.url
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
			stacks: {
				...state.stacks,
				[state.activeId]: {
					...stack,
					index
				}
			},
			tabs: state.tabs.map((tab) => tab.id === state.activeId ? {
				...tab,
				url: resolved.url,
				title: resolved.title
			} : tab),
			loading: true,
			querySeed: resolved.url
		});
		beginLoad(state.activeId, resolved);
	},
	reload: () => {
		const state = get();
		const tab = state.tabs.find((item) => item.id === state.activeId);
		if (!tab) return;
		const resolved = resolveUrl(tab.url);
		set({
			loading: true,
			loadMs: null,
			requestLog: []
		});
		beginLoad(tab.id, resolved);
	},
	newTab: (url) => {
		const resolved = resolveUrl(url ?? get().home);
		const id = uid("tab");
		const tab = {
			id,
			url: resolved.url,
			title: resolved.title,
			pinned: false,
			blocked: 0
		};
		set((state) => ({
			tabs: [...state.tabs, tab],
			activeId: id,
			stacks: {
				...state.stacks,
				[id]: {
					entries: [resolved.url],
					index: 0
				}
			},
			querySeed: resolved.url,
			loading: true,
			menuOpen: false
		}));
		beginLoad(id, resolved);
	},
	closeTab: (id) => {
		const state = get();
		const victim = state.tabs.find((tab) => tab.id === id);
		if (!victim) return;
		const stack = stackOf(state.stacks, id, victim.url);
		const closedTabs = [{
			url: victim.url,
			title: victim.title,
			pinned: victim.pinned,
			entries: stack.entries,
			index: stack.index
		}, ...state.closedTabs].slice(0, 12);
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
			menuOpen: false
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
				menuOpen: false
			});
			return;
		}
		const resolved = resolveUrl(tab.url);
		set({
			activeId: id,
			querySeed: resolved.url,
			loading: true,
			requestLog: [],
			menuOpen: false
		});
		beginLoad(id, resolved);
	},
	pinTab: (id) => set((state) => {
		const tabs = state.tabs.map((tab) => tab.id === id ? {
			...tab,
			pinned: !tab.pinned
		} : tab);
		const pinned = tabs.filter((tab) => tab.pinned);
		const rest = tabs.filter((tab) => !tab.pinned);
		const next = tabs.find((tab) => tab.id === id);
		return {
			tabs: [...pinned, ...rest],
			notice: next?.pinned ? "Pestaña fijada" : "Pestaña suelta"
		};
	}),
	duplicateTab: (id) => {
		const state = get();
		const source = state.tabs.find((tab) => tab.id === id);
		if (!source) return;
		const copyId = uid("tab");
		const copy = {
			...source,
			id: copyId,
			pinned: false
		};
		const index = state.tabs.findIndex((tab) => tab.id === id);
		const inserted = [
			...state.tabs.slice(0, index + 1),
			copy,
			...state.tabs.slice(index + 1)
		];
		const tabs = [...inserted.filter((tab) => tab.pinned), ...inserted.filter((tab) => !tab.pinned)];
		const stack = stackOf(state.stacks, id, source.url);
		const cached = state.logs[id];
		set({
			tabs,
			activeId: copyId,
			stacks: {
				...state.stacks,
				[copyId]: {
					entries: [...stack.entries],
					index: stack.index
				}
			},
			logs: cached ? {
				...state.logs,
				[copyId]: cached
			} : state.logs,
			loadTimes: state.loadTimes[id] ? {
				...state.loadTimes,
				[copyId]: state.loadTimes[id]
			} : state.loadTimes,
			querySeed: copy.url,
			requestLog: cached ?? state.requestLog,
			loading: false,
			loadMs: state.loadTimes[id] ?? state.loadMs,
			menuOpen: false,
			notice: "Pestaña duplicada"
		});
	},
	moveTab: (fromId, beforeId) => set((state) => {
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
		const closedTabs = [...state.tabs.filter((tab) => !keep.some((item) => item.id === tab.id)).map((tab) => {
			const stack = stackOf(state.stacks, tab.id, tab.url);
			return {
				url: tab.url,
				title: tab.title,
				pinned: false,
				entries: stack.entries,
				index: stack.index
			};
		}), ...state.closedTabs].slice(0, 12);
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
			notice: "Cerradas las demás pestañas"
		});
		if (!cached) beginLoad(active.id, resolveUrl(active.url));
	},
	closeToRight: (id) => {
		const state = get();
		const index = state.tabs.findIndex((tab) => tab.id === id);
		if (index < 0) return;
		const keep = state.tabs.filter((tab, at) => at <= index || tab.pinned);
		if (keep.length === state.tabs.length) return;
		const closedTabs = [...state.tabs.filter((tab) => !keep.some((item) => item.id === tab.id)).map((tab) => {
			const stack = stackOf(state.stacks, tab.id, tab.url);
			return {
				url: tab.url,
				title: tab.title,
				pinned: false,
				entries: stack.entries,
				index: stack.index
			};
		}), ...state.closedTabs].slice(0, 12);
		const stacks = Object.fromEntries(keep.map((tab) => [tab.id, stackOf(state.stacks, tab.id, tab.url)]));
		const activeStill = keep.some((tab) => tab.id === state.activeId);
		const active = activeStill ? keep.find((tab) => tab.id === state.activeId) : keep[keep.length - 1];
		const cached = state.logs[active.id];
		set({
			tabs: keep,
			stacks,
			closedTabs,
			activeId: active.id,
			querySeed: active.url,
			loading: !cached && !activeStill,
			requestLog: cached ?? (activeStill ? state.requestLog : []),
			loadMs: state.loadTimes[active.id] ?? (activeStill ? state.loadMs : null)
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
		const tab = {
			id,
			url: resolved.url,
			title: item.title || resolved.title,
			pinned: false,
			blocked: 0
		};
		const pinned = state.tabs.filter((entry) => entry.pinned);
		const open = state.tabs.filter((entry) => !entry.pinned);
		set({
			closedTabs: rest,
			tabs: [
				...pinned,
				...open,
				tab
			],
			activeId: id,
			stacks: {
				...state.stacks,
				[id]: {
					entries: item.entries.length ? item.entries : [resolved.url],
					index: Math.min(item.index, Math.max(0, item.entries.length - 1))
				}
			},
			querySeed: resolved.url,
			loading: true,
			requestLog: [],
			menuOpen: false
		});
		beginLoad(id, resolved);
	},
	toggleCategory: (category) => {
		set((state) => ({ disabledCategories: state.disabledCategories.includes(category) ? state.disabledCategories.filter((item) => item !== category) : [...state.disabledCategories, category] }));
		get().reload();
	},
	addCustomRule: (pattern) => {
		const clean = pattern.trim();
		if (clean.length < 3 || clean.length > 180) {
			set({ notice: "La regla tiene que ser más concreta" });
			return;
		}
		const state = get();
		if ([...RULES, ...state.customRules].some((rule) => rule.pattern === clean)) {
			set({ notice: "Esa regla ya está" });
			return;
		}
		set({
			customRules: [{
				id: uid("rule"),
				pattern: clean,
				note: "Regla tuya",
				category: "custom"
			}, ...state.customRules],
			notice: "Regla añadida"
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
			notice: has ? `Volví a filtrar ${host}` : `${host} queda permitido en esta sesión`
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
				notice: "Favorito quitado"
			});
			return;
		}
		set({
			bookmarks: [{
				id: uid("bm"),
				url: tab.url,
				title: tab.title,
				category: "General",
				at: Date.now()
			}, ...state.bookmarks],
			notice: "Guardado en favoritos"
		});
	},
	removeBookmark: (id) => set((state) => ({ bookmarks: state.bookmarks.filter((item) => item.id !== id) })),
	toggleBlocker: () => {
		const state = get();
		const blockerOn = !state.blockerOn;
		const tab = state.tabs.find((item) => item.id === state.activeId);
		const log = buildLog(resolveUrl(tab?.url ?? "navegador://inicio"), rulesFor({
			...state,
			blockerOn
		}), blockerOn, state.allowHosts);
		const blocked = log.filter((item) => item.blocked).length;
		set({
			blockerOn,
			requestLog: log,
			logs: tab ? {
				...state.logs,
				[tab.id]: log
			} : state.logs,
			tabs: state.tabs.map((item) => item.id === tab?.id ? {
				...item,
				blocked
			} : item),
			blockedTotal: blockerOn ? state.blockedTotal + blocked : state.blockedTotal,
			notice: blockerOn ? "Bloqueador activo" : "Bloqueador en pausa"
		});
	},
	setTheme: (theme) => set({ theme }),
	setHome: (home) => set({ home }),
	setProxy: (patch) => set((state) => {
		const proxy = {
			...state.proxy,
			...patch
		};
		const port = Number(proxy.port);
		const valid = proxy.host.trim().length > 0 && port >= 1 && port <= 65535;
		if (proxy.enabled && !valid) return {
			proxy: {
				...proxy,
				enabled: false
			},
			notice: "El proxy necesita un host y un puerto entre 1 y 65535"
		};
		if (patch.enabled !== void 0) return {
			proxy,
			notice: proxy.enabled ? `Proxy ${proxy.scheme} recordado para esta sesión` : "Proxy apagado"
		};
		return { proxy };
	}),
	setVpn: (id) => set({
		vpnNode: id,
		notice: id ? "Nodo de demostración conectado. No hay túnel real." : "VPN de demostración apagada"
	}),
	setMine: (on) => set({ mineSim: on }),
	toggleExtension: (id) => {
		set((state) => ({ extensions: state.extensions.includes(id) ? state.extensions.filter((item) => item !== id) : [...state.extensions, id] }));
		get().reload();
	},
	installPwa: (id) => set((state) => ({
		installed: state.installed.includes(id) ? state.installed : [...state.installed, id],
		appMode: id,
		notice: "Aplicación instalada en esta sesión"
	})),
	uninstallPwa: (id) => set((state) => ({
		installed: state.installed.filter((item) => item !== id),
		appMode: state.appMode === id ? null : state.appMode
	})),
	openApp: (id) => set({ appMode: id }),
	setNotes: (notes) => set({ notes }),
	addTask: (text) => set((state) => ({ tasks: [{
		id: uid("task"),
		text,
		done: false
	}, ...state.tasks] })),
	toggleTask: (id) => set((state) => ({ tasks: state.tasks.map((task) => task.id === id ? {
		...task,
		done: !task.done
	} : task) })),
	startDownload: (kind) => {
		const file = downloadBody(kind);
		const id = uid("dl");
		set((state) => ({
			downloads: [{
				id,
				name: file.filename,
				kind,
				progress: 0,
				status: "active",
				at: Date.now()
			}, ...state.downloads],
			downloadsOpen: true
		}));
		const tick = () => {
			const current = get().downloads.find((item) => item.id === id);
			if (!current || current.status !== "active") return;
			const progress = Math.min(100, current.progress + 12);
			if (progress >= 100) {
				window.clearInterval(timers.get(id));
				timers.delete(id);
				set((state) => ({ downloads: state.downloads.map((item) => item.id === id ? {
					...item,
					progress: 100,
					status: "done"
				} : item) }));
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
			set((state) => ({ downloads: state.downloads.map((item) => item.id === id ? {
				...item,
				progress
			} : item) }));
		};
		timers.set(id, window.setInterval(tick, 160));
	},
	setDownloadStatus: (id, status) => {
		const timer = timers.get(id);
		if (timer) {
			window.clearInterval(timer);
			timers.delete(id);
		}
		set((state) => ({ downloads: state.downloads.map((item) => item.id === id ? {
			...item,
			status
		} : item) }));
		if (status === "active") {
			const kind = get().downloads.find((item) => item.id === id)?.kind ?? "report";
			const tick = () => {
				const current = get().downloads.find((item) => item.id === id);
				if (!current || current.status !== "active") return;
				const progress = Math.min(100, current.progress + 12);
				if (progress >= 100) {
					window.clearInterval(timers.get(id));
					timers.delete(id);
					set((state) => ({ downloads: state.downloads.map((item) => item.id === id ? {
						...item,
						progress: 100,
						status: "done"
					} : item) }));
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
				set((state) => ({ downloads: state.downloads.map((item) => item.id === id ? {
					...item,
					progress
				} : item) }));
			};
			timers.set(id, window.setInterval(tick, 160));
		}
	},
	ask: (text) => {
		const trimmed = text.trim();
		if (!trimmed) return;
		const state = get();
		const user = {
			id: uid("msg"),
			role: "user",
			text: trimmed
		};
		const answer = localAnswer(trimmed, state);
		if (answer.bookmark) get().toggleBookmark();
		if (answer.blocker) get().toggleBlocker();
		const assistant = {
			id: uid("msg"),
			role: "assistant",
			text: answer.text
		};
		set((current) => ({
			messages: [
				...current.messages,
				user,
				assistant
			].slice(-40),
			aiOpen: true
		}));
	},
	setPanel: (panel, open) => set((state) => {
		const next = open ?? !state[panel === "ai" ? "aiOpen" : panel === "downloads" ? "downloadsOpen" : panel === "privacy" ? "privacyOpen" : panel === "xray" ? "xrayOpen" : "menuOpen"];
		return {
			aiOpen: panel === "ai" ? next : false,
			downloadsOpen: panel === "downloads" ? next : false,
			privacyOpen: panel === "privacy" ? next : false,
			xrayOpen: panel === "xray" ? next : state.xrayOpen,
			menuOpen: panel === "menu" ? next : false
		};
	}),
	clearNotice: () => set({ notice: null }),
	clearHistory: () => set({
		history: [],
		notice: "Historial vacío"
	}),
	focusAddress: () => set((state) => ({ focusNonce: state.focusNonce + 1 })),
	exportSession: () => {
		const state = get();
		const blob = new Blob([JSON.stringify(persistable(state), null, 2)], { type: "application/json" });
		const href = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = href;
		link.download = `navegador-x-${VERSION}.json`;
		document.body.appendChild(link);
		link.click();
		link.remove();
		URL.revokeObjectURL(href);
		set({ notice: "Sesión exportada" });
	}
}));
function localAnswer(text, state) {
	const q = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
	const tab = state.tabs.find((item) => item.id === state.activeId);
	const resolved = resolveUrl(tab?.url ?? "");
	const blocked = state.requestLog.filter((item) => item.blocked);
	if (/(favorito|marcador)/.test(q) && /(anad|agreg|guarda|marca|pon)/.test(q)) return {
		bookmark: true,
		text: state.bookmarks.some((item) => item.url === tab?.url) ? `Quité «${tab?.title ?? "esta página"}» de favoritos.` : `Guardé «${tab?.title ?? "esta página"}» en favoritos.`
	};
	if (/bloqueador/.test(q) && /(pausa|apaga|desactiva|activa|enciende)/.test(q)) return {
		blocker: true,
		text: state.blockerOn ? "Pausé el bloqueador. La próxima vista mostrará los huecos de anuncio del catálogo." : "Activé el bloqueador. Recarga el laboratorio para ver la bitácora."
	};
	if (/resum/.test(q)) {
		if (resolved.kind === "site") return { text: `${resolved.article.title}. ${resolved.article.standfirst} ${resolved.article.paragraphs[0]}` };
		return { text: `Estás en ${resolved.title} (${resolved.url}). ${resolved.kind === "page" ? "Es una página del runtime, no un sitio externo." : "No hay un artículo del catálogo que resumir."}` };
	}
	if (/bloque|anuncio|tracker|rastrea/.test(q)) return { text: state.blockerOn ? `Bloqueador activo. En esta carga cancelé ${blocked.length} solicitud${blocked.length === 1 ? "" : "es"}. En la sesión van ${state.blockedTotal}.` : "El bloqueador está en pausa. Actívalo en la barra o pídeme que lo encienda." };
	if (/proxy/.test(q)) return { text: state.proxy.enabled ? `Hay un perfil ${state.proxy.scheme} hacia ${state.proxy.host}:${state.proxy.port}. En esta edición web solo se recuerda: no reescribe el tráfico.` : "No hay proxy activo. Puedes guardar un perfil SOCKS o HTTP en Ajustes." };
	if (/vpn|miner/.test(q)) return { text: "VPN X y Minería son demostraciones de interfaz, igual que en el escritorio. No abren un túnel ni usan la CPU para hashes." };
	if (/version|autor|licencia|quien/.test(q)) return { text: `Navegador X ${VERSION}, MIT, cryptojacxas-ship-it. Esta es la edición web del Runtime OS.` };
	return { text: `Puedo resumir «${tab?.title ?? "la página"}», guardar el favorito o contarte los bloqueos. Prueba también navegador://bloqueador, el laboratorio en lab.trackers o el directorio pwa.directory.` };
}
if (typeof window !== "undefined") useBrowser.subscribe((state) => {
	if (!state.hydrated) return;
	localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable(state)));
});
function activeTab(state) {
	return state.tabs.find((tab) => tab.id === state.activeId) ?? state.tabs[0];
}
function Frame({ kicker, title, lede, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-muted uppercase",
				children: kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-2xl font-semibold tracking-tight sm:text-3xl",
				children: title
			}),
			lede ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
				children: lede
			}) : null
		] }), children]
	});
}
function Card({ children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: `rounded-card border border-line bg-card p-4 ${className}`,
		children
	});
}
function Viewport() {
	const url = useBrowser((state) => activeTab(state).url);
	const loading = useBrowser((state) => state.loading);
	const resolved = resolveUrl(url);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-full overflow-auto nx-scroll",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `grad-fill h-0.5 origin-left transition-transform ${loading ? "scale-x-75" : "scale-x-0"}`,
				"aria-hidden": true
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "px-4 pt-3 text-xs text-muted",
				children: [
					"Cargando ",
					resolved.title,
					"…"
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedView, { resolved })
		]
	});
}
function ResolvedView({ resolved }) {
	if (resolved.kind === "site") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteView, {
		site: resolved.site,
		article: resolved.article
	});
	if (resolved.kind === "search") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchView, { q: resolved.q });
	if (resolved.kind === "external") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalView, { url: resolved.url });
	if (resolved.kind === "missing") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissingView, {
		url: resolved.url,
		title: resolved.title
	});
	switch (resolved.page) {
		case "dashboard": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dashboard, {});
		case "home": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Home$1, {});
		case "runtime": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Runtime, {});
		case "market": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Market, {});
		case "vpn": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vpn, {});
		case "blocker": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Blocker, {});
		case "mine": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mine, {});
		case "ai": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiPage, {});
		case "bookmarks": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmarks, {});
		case "history": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryPage, {});
		case "settings": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPage, {});
		case "about": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {});
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissingView, {
			url: resolved.url,
			title: "Sin vista"
		});
	}
}
function Dashboard() {
	const go = useBrowser((state) => state.go);
	const tabs = useBrowser((state) => state.tabs.length);
	const blocked = useBrowser((state) => state.blockedTotal);
	const bookmarks = useBrowser((state) => state.bookmarks.length);
	const downloads = useBrowser((state) => state.downloads.length);
	const history = useBrowser((state) => state.history).slice(0, 5);
	const installed = useBrowser((state) => state.installed);
	const openApp = useBrowser((state) => state.openApp);
	const blockerOn = useBrowser((state) => state.blockerOn);
	const vpn = useBrowser((state) => state.vpnNode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		kicker: "Runtime OS",
		title: "Dashboard",
		lede: "El kernel de esta sesión: qué está abierto, qué se canceló y a dónde saltar.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-4",
				children: [
					{
						label: "Pestañas",
						value: String(tabs)
					},
					{
						label: "Canceladas",
						value: String(blocked)
					},
					{
						label: "Favoritos",
						value: String(bookmarks)
					},
					{
						label: "Descargas",
						value: String(downloads)
					}
				].map((stat) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-muted uppercase",
					children: stat.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 font-mono text-2xl font-semibold",
					children: stat.value
				})] }, stat.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 lg:grid-cols-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "lg:col-span-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-widest text-muted uppercase",
						children: "Accesos"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid gap-2 sm:grid-cols-2",
						children: SPEED_DIAL.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => go(item.url),
							className: "flex items-center justify-between rounded-control border border-line bg-elev px-3 py-3 text-left hover:border-line-strong",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm font-medium",
								children: item.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted",
								children: item.hint
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-mono text-xs text-cyan",
								children: "ir"
							})]
						}, item.url))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "lg:col-span-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-widest text-muted uppercase",
							children: "Sesión"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-3 space-y-2 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted",
										children: "Bloqueador"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: blockerOn ? "activo" : "en pausa" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted",
										children: "VPN"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: vpn ? VPN_NODES.find((node) => node.id === vpn)?.city : "sin túnel" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted",
										children: "Versión"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-mono text-xs",
										children: VERSION
									})]
								})
							]
						}),
						installed.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 flex flex-wrap gap-2",
							children: installed.map((id) => {
								const app = PWAS.find((item) => item.id === id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => openApp(id),
									className: "rounded-control border border-line px-3 py-2 text-xs font-medium",
									children: app?.name ?? id
								}, id);
							})
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-muted uppercase",
				children: "Actividad"
			}), history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "Todavía no hay visitas en esta sesión."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line",
				children: history.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => go(item.url),
					className: "flex w-full flex-col py-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-medium",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate font-mono text-xs text-muted",
						children: item.url
					})]
				}) }, item.id))
			})] })
		]
	});
}
function Home$1() {
	const go = useBrowser((state) => state.go);
	const focus = useBrowser((state) => state.extensions.includes("focus"));
	const [q, setQ] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		kicker: "Navegar",
		title: "¿A dónde?",
		lede: "Busca en el catálogo o abre una dirección. Los esquemas navegador:// se quedan dentro.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex flex-col gap-2 sm:flex-row",
				onSubmit: (event) => {
					event.preventDefault();
					go(q);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "sr-only",
						htmlFor: "home-search",
						children: "Buscar o escribir una dirección"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "home-search",
						value: q,
						onChange: (event) => setQ(event.target.value),
						placeholder: "aurora.news, bloqueador, privacidad…",
						className: "h-12 min-w-0 flex-1 rounded-control border border-line bg-elev px-4 font-mono text-sm outline-none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "grad-fill h-12 rounded-control px-5 text-sm font-semibold text-on-grad",
						children: "Abrir"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
				children: SPEED_DIAL.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => go(item.url),
					className: "rounded-card border border-line bg-card p-4 text-left hover:border-line-strong",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grad-text font-mono text-xs",
							children: item.hint
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 block text-base font-semibold",
							children: item.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block truncate font-mono text-xs text-muted",
							children: item.url
						})
					]
				}, item.url))
			}),
			focus ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-muted uppercase",
				children: "Dentro del runtime"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: [
					["Bloqueador", "navegador://bloqueador"],
					["Runtime", "runtime://kernel"],
					["Mercado", "navegador://mercado"],
					["IA X", "navegador://ia"],
					["Titularidad", "navegador://acerca"]
				].map(([label, url]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => go(url),
					className: "rounded-control border border-line px-3 py-2 text-sm",
					children: label
				}, url))
			})] })
		]
	});
}
function Runtime() {
	const [ticks, setTicks] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setTicks((value) => value + 1), 1e3);
		return () => window.clearInterval(id);
	}, []);
	const blockerOn = useBrowser((state) => state.blockerOn);
	const proxyOn = useBrowser((state) => state.proxy.enabled);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		kicker: "runtime://kernel",
		title: "Runtime OS",
		lede: "Módulos que la interfaz puede consultar. El scheduler de esta edición cuenta turnos de la vista, no procesos de Chromium.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 sm:grid-cols-2",
			children: MODULES.map((mod) => {
				const hot = mod.id === "ads" ? blockerOn : mod.id === "proxy" ? proxyOn : true;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, {
								className: "size-4 text-cyan",
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-mono text-sm font-medium",
								children: mod.name
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-xs font-medium ${hot ? "text-ok" : "text-muted"}`,
							children: hot ? "en línea" : "inactivo"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: mod.detail
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 font-mono text-xs text-muted",
						children: ["tick ", ticks]
					})
				] }, mod.id);
			})
		})
	});
}
function Market() {
	const extensions = useBrowser((state) => state.extensions);
	const toggle = useBrowser((state) => state.toggleExtension);
	const installed = useBrowser((state) => state.installed);
	const install = useBrowser((state) => state.installPwa);
	const openApp = useBrowser((state) => state.openApp);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		kicker: "Mercado",
		title: "Extensiones y apps",
		lede: "Lo que actives queda en esta sesión. Escudo estricto añade reglas y recarga la pestaña.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 md:grid-cols-3",
			children: EXTENSIONS.map((item) => {
				const on = extensions.includes(item.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold",
						children: item.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: item.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => toggle(item.id),
						className: `mt-4 h-11 rounded-control px-4 text-sm font-semibold ${on ? "border border-line" : "grad-fill text-on-grad"}`,
						children: on ? "Quitar" : "Activar"
					})
				] }, item.id);
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 sm:grid-cols-2",
			children: PWAS.map((app) => {
				const on = installed.includes(app.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-muted uppercase",
						children: app.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 text-base font-semibold",
						children: app.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: app.summary
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => on ? openApp(app.id) : install(app.id),
						className: "mt-4 h-11 rounded-control border border-line px-4 text-sm font-medium",
						children: on ? "Abrir" : "Instalar"
					})
				] }, app.id);
			})
		})]
	});
}
function Vpn() {
	const node = useBrowser((state) => state.vpnNode);
	const setVpn = useBrowser((state) => state.setVpn);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		kicker: "Demostración",
		title: "VPN X",
		lede: "Elige un nodo para ver el estado en el dashboard. Esta edición no tuneliza tráfico: el aviso es el mismo que en el escritorio.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "border-warn/40",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed",
				children: "Panel de interfaz. Conectar no abre un túnel, no cambia tu IP y no sale de este navegador."
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "grid gap-3 sm:grid-cols-2",
			children: VPN_NODES.map((item) => {
				const on = node === item.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setVpn(on ? null : item.id),
					className: `flex w-full items-center justify-between rounded-card border px-4 py-4 text-left ${on ? "border-cyan bg-card" : "border-line bg-card"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-medium",
						children: item.city
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs text-muted",
						children: item.country
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-right",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block font-mono text-sm",
							children: [item.ms, " ms"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs text-muted",
							children: on ? "conectado" : "disponible"
						})]
					})]
				}) }, item.id);
			})
		})]
	});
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
	const [filter, setFilter] = (0, import_react.useState)("");
	const [draft, setDraft] = (0, import_react.useState)("");
	const rules = collectRules(strict, custom, disabled);
	const shown = collectRules(strict, custom, []).filter((rule) => `${rule.pattern} ${rule.note} ${rule.category}`.toLowerCase().includes(filter.trim().toLowerCase()));
	const blockedNow = log.filter((item) => item.blocked).length;
	const resolved = resolveUrl(pageUrl);
	const siteHost = resolved.kind === "site" ? resolved.site.host : "";
	const allowed = siteHost ? allowHosts.includes(siteHost) : false;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		kicker: "AdblockEngine",
		title: "Bloqueador",
		lede: "Reglas por categoría, con terceros, excepciones y las que escribas tú. La bitácora dice cuál coincidió.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-muted uppercase",
							children: "Estado"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-lg font-semibold",
							children: on ? "Activo" : "En pausa"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: toggle,
							className: "mt-3 h-11 rounded-control border border-line px-4 text-sm font-medium",
							children: on ? "Pausar" : "Activar"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-muted uppercase",
						children: "Esta pestaña"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-mono text-2xl",
						children: blockedNow
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-muted uppercase",
						children: "Sesión"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-mono text-2xl",
						children: total
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-muted uppercase",
					children: "Categorías"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: CATEGORIES.map((category) => {
						const off = disabled.includes(category.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => toggleCategory(category.id),
							className: `h-11 rounded-control px-3 text-sm ${off ? "border border-line text-muted" : "border border-cyan"}`,
							children: [category.label, off ? " off" : ""]
						}, category.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => toggleAllow(siteHost),
					className: "mt-3 h-11 rounded-control border border-line px-4 text-sm",
					children: siteHost ? allowed ? `Volver a filtrar ${siteHost}` : `Permitir ${siteHost}` : "Abre un sitio del catálogo para permitir su dominio"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-widest text-muted uppercase",
				children: "Bitácora de esta pestaña"
			}), log.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "Abre el laboratorio o Aurora. Al cambiar de pestaña se conserva la bitácora."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 divide-y divide-line",
				children: log.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-start justify-between gap-3 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate font-mono text-xs",
							children: item.url
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: [
								item.kind,
								" · ",
								item.ms,
								" ms",
								item.rule ? ` · ${item.rule}` : ""
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `shrink-0 text-xs font-semibold ${item.blocked ? "text-magenta" : "text-ok"}`,
						children: item.blocked ? "cancelada" : item.rule ? "excepción" : "permitida"
					})]
				}, item.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex flex-col gap-2 sm:flex-row",
					onSubmit: (event) => {
						event.preventDefault();
						addRule(draft);
						setDraft("");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "sr-only",
							htmlFor: "custom-rule",
							children: "Nueva regla"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "custom-rule",
							value: draft,
							onChange: (event) => setDraft(event.target.value),
							placeholder: "||ejemplo.com^ o */promo/*",
							className: "h-11 min-w-0 flex-1 rounded-control border border-line bg-elev px-3 font-mono text-sm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "grad-fill h-11 rounded-control px-4 text-sm font-semibold text-on-grad",
							children: "Añadir"
						})
					]
				}),
				custom.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2",
					children: custom.map((rule) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 flex-1 truncate font-mono text-xs",
							children: rule.pattern
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => removeRule(rule.id),
							className: "h-10 rounded-control px-3 text-xs",
							children: "Quitar"
						})]
					}, rule.id))
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold tracking-widest text-muted uppercase",
						children: [
							RULES.length,
							" de serie · ",
							rules.length,
							" activas"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: filter,
						onChange: (event) => setFilter(event.target.value),
						placeholder: "Filtrar reglas",
						className: "h-11 rounded-control border border-line bg-elev px-3 text-sm sm:w-56",
						"aria-label": "Filtrar reglas"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 max-h-80 space-y-2 overflow-auto nx-scroll",
					children: shown.map((rule) => {
						const off = disabled.includes(rule.category);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: `flex items-baseline justify-between gap-3 rounded-control px-3 py-2 ${off ? "text-muted" : "bg-elev"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate font-mono text-xs",
									children: rule.pattern
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted",
									children: rule.note
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 text-xs uppercase",
								children: CATEGORIES.find((item) => item.id === rule.category)?.label ?? "Tuya"
							})]
						}, rule.id);
					})
				})
			] })
		]
	});
}
function Mine() {
	const on = useBrowser((state) => state.mineSim);
	const setMine = useBrowser((state) => state.setMine);
	const [rate, setRate] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!on) return;
		const id = window.setInterval(() => setRate(118 + Math.round(Math.random() * 14)), 700);
		return () => window.clearInterval(id);
	}, [on]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		kicker: "Demostración",
		title: "Minería",
		lede: "Animación de un panel. No calcula hashes ni usa tu equipo para ello.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "border-warn/40",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, {
					className: "mt-0.5 size-4 text-warn",
					"aria-hidden": true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed",
					children: "Igual que en el escritorio: este panel es una demostración de interfaz. El botón solo mueve un número en pantalla."
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "font-mono text-3xl",
			children: [
				on ? rate.toFixed(0) : "0",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-base text-muted",
					children: "h/s ficticios"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => setMine(!on),
			className: "mt-4 h-11 rounded-control border border-line px-4 text-sm font-semibold",
			children: on ? "Detener simulación" : "Simular"
		})] })]
	});
}
function AiPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		kicker: "Cortex local",
		title: "IA X",
		lede: "Motor de la sesión. Resume la página abierta, marca favoritos y lee el contador del bloqueador.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatThread, {})
	});
}
function ChatThread({ inputId = "ai-input" }) {
	const messages = useBrowser((state) => state.messages);
	const ask = useBrowser((state) => state.ask);
	const [text, setText] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-80 flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-1 flex-col gap-3",
				children: messages.map((message) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: `max-w-[40rem] rounded-card px-4 py-3 text-sm leading-relaxed ${message.role === "user" ? "ml-auto bg-elev" : "border border-line bg-card"}`,
					children: message.text
				}, message.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [
					"Resume esta página",
					"¿Cuánto bloqueaste?",
					"Guarda este favorito"
				].map((prompt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => ask(prompt),
					className: "rounded-control border border-line px-3 py-2 text-xs",
					children: prompt
				}, prompt))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 flex gap-2",
				onSubmit: (event) => {
					event.preventDefault();
					ask(text);
					setText("");
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "sr-only",
						htmlFor: inputId,
						children: "Mensaje para IA X"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: inputId,
						value: text,
						onChange: (event) => setText(event.target.value),
						placeholder: "Pregunta sobre esta página",
						className: "h-12 min-w-0 flex-1 rounded-control border border-line bg-elev px-3 text-sm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "grad-fill h-12 rounded-control px-4 text-sm font-semibold text-on-grad",
						children: "Enviar"
					})
				]
			})
		]
	});
}
function Bookmarks() {
	const items = useBrowser((state) => state.bookmarks);
	const go = useBrowser((state) => state.go);
	const remove = useBrowser((state) => state.removeBookmark);
	const categories = Array.from(new Set(items.map((item) => item.category)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		kicker: "SessionStore",
		title: "Favoritos",
		lede: "Se quedan en este navegador. La estrella de la barra guarda o quita la página abierta.",
		children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "No hay favoritos. Abre una página y pulsa la estrella."
		}) }) : categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs font-semibold tracking-widest text-muted uppercase",
			children: category
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 divide-y divide-line",
			children: items.filter((item) => item.category === category).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-2 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => go(item.url),
					className: "min-w-0 flex-1 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm font-medium",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate font-mono text-xs text-muted",
						children: item.url
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => remove(item.id),
					className: "grid size-11 place-items-center rounded-control",
					"aria-label": `Quitar ${item.title}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
				})]
			}, item.id))
		})] }, category))
	});
}
function HistoryPage() {
	const items = useBrowser((state) => state.history);
	const go = useBrowser((state) => state.go);
	const clear = useBrowser((state) => state.clearHistory);
	const [q, setQ] = (0, import_react.useState)("");
	const shown = items.filter((item) => `${item.title} ${item.url}`.toLowerCase().includes(q.trim().toLowerCase()));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		kicker: "BrowserKernel",
		title: "Historial",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-2 sm:flex-row",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: q,
				onChange: (event) => setQ(event.target.value),
				placeholder: "Filtrar",
				"aria-label": "Filtrar historial",
				className: "h-11 min-w-0 flex-1 rounded-control border border-line bg-elev px-3 text-sm"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: clear,
				className: "h-11 rounded-control border border-line px-4 text-sm",
				children: "Vaciar"
			})]
		}), shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Nada que mostrar."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-line rounded-card border border-line bg-card px-4",
			children: shown.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => go(item.url),
				className: "w-full py-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm font-medium",
					children: item.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block truncate font-mono text-xs text-muted",
					children: item.url
				})]
			}) }, item.id))
		})]
	});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		kicker: "Ajustes",
		title: "Esta sesión",
		lede: "Tema, página de inicio y un perfil de proxy que se recuerda. La contraseña no se guarda.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-muted uppercase",
					children: "Apariencia"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTheme("dark"),
						className: `h-11 rounded-control px-4 text-sm ${theme === "dark" ? "grad-fill text-on-grad" : "border border-line"}`,
						children: "Dark Space"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTheme("light"),
						className: `h-11 rounded-control px-4 text-sm ${theme === "light" ? "grad-fill text-on-grad" : "border border-line"}`,
						children: "Light Aura"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-xs font-semibold tracking-widest text-muted uppercase",
					children: "Inicio de pestaña nueva"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setHome("navegador://dashboard"),
						className: `h-11 rounded-control px-4 text-sm ${home.endsWith("dashboard") ? "border border-cyan" : "border border-line"}`,
						children: "Dashboard"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setHome("navegador://inicio"),
						className: `h-11 rounded-control px-4 text-sm ${home.endsWith("inicio") ? "border border-cyan" : "border border-line"}`,
						children: "Navegar"
					})]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-muted uppercase",
					children: "Proxy"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "SOCKS5, SOCKS4, HTTP o HTTPS. En la edición web el perfil se muestra en la barra; no reescribe la conexión."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-4 grid gap-3 sm:grid-cols-2",
					onSubmit: (event) => {
						event.preventDefault();
						setProxy({ enabled: true });
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm",
							children: ["Esquema", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: proxy.scheme,
								onChange: (event) => setProxy({ scheme: event.target.value }),
								className: "mt-1 h-11 w-full rounded-control border border-line bg-elev px-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "socks5",
										children: "SOCKS5"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "socks4",
										children: "SOCKS4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "http",
										children: "HTTP"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "https",
										children: "HTTPS"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm",
							children: ["Puerto", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: proxy.port,
								onChange: (event) => setProxy({ port: event.target.value }),
								inputMode: "numeric",
								className: "mt-1 h-11 w-full rounded-control border border-line bg-elev px-3 font-mono"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm sm:col-span-2",
							children: ["Host", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: proxy.host,
								onChange: (event) => setProxy({ host: event.target.value }),
								placeholder: "127.0.0.1",
								className: "mt-1 h-11 w-full rounded-control border border-line bg-elev px-3 font-mono"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm",
							children: ["Usuario", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: proxy.user,
								onChange: (event) => setProxy({ user: event.target.value }),
								className: "mt-1 h-11 w-full rounded-control border border-line bg-elev px-3"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "text-sm",
							children: ["Contraseña en memoria", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "password",
								value: proxy.password,
								onChange: (event) => setProxy({ password: event.target.value }),
								autoComplete: "off",
								className: "mt-1 h-11 w-full rounded-control border border-line bg-elev px-3"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "grad-fill h-11 rounded-control px-4 text-sm font-semibold text-on-grad",
								children: "Usar perfil"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setProxy({ enabled: false }),
								className: "h-11 rounded-control border border-line px-4 text-sm",
								children: "Apagar"
							})]
						})
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-muted uppercase",
					children: "Archivos"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => startDownload("rules"),
							className: "h-11 rounded-control border border-line px-4 text-sm",
							children: "Descargar reglas"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => startDownload("report"),
							className: "h-11 rounded-control border border-line px-4 text-sm",
							children: "Informe de privacidad"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: exportSession,
							className: "h-11 rounded-control border border-line px-4 text-sm",
							children: "Exportar sesión"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs text-muted",
					children: "Atajos: Ctrl+T pestaña, Ctrl+Shift+T reabrir, Ctrl+Tab cambiar, Ctrl+W cerrar, Ctrl+1 a 9 elegir, Ctrl+L dirección, Ctrl+D favorito. Clic derecho en una pestaña para fijarla o duplicarla."
				})
			] })
		]
	});
}
function About() {
	const rows = [
		["Producto", "Navegador X"],
		["Versión", `${VERSION} · edición web`],
		["Autor", "cryptojacxas-ship-it"],
		["Licencia", "MIT"],
		["Motor de esta vista", "Runtime web sobre el navegador anfitrión"],
		["Escritorio", "Electron / Chromium, bloqueador y proxy de red"]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Frame, {
		kicker: "Titularidad",
		title: "De quién es esto",
		lede: "Autor, licencia y qué hace de verdad cada edición.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
			className: "divide-y divide-line",
			children: rows.map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-1 py-3 sm:flex-row sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
					className: "text-sm text-muted",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
					className: "text-sm font-medium sm:text-right",
					children: value
				})]
			}, label))
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm leading-relaxed",
			children: "Los paneles de minería y de VPN son demostración de interfaz. El bloqueador sí decide sobre el catálogo de esta edición y deja contadores. El proxy se valida y se recuerda; en el escritorio además se aplica a la red."
		}) })]
	});
}
function SearchView({ q }) {
	const go = useBrowser((state) => state.go);
	const hits = searchCatalog(q);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		kicker: "Buscar",
		title: q ? `Resultados para “${q}”` : "Buscar",
		lede: "Catálogo interno y páginas del runtime.",
		children: hits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Sin coincidencias. Prueba privacidad, kernel o pwa."
		}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "flex flex-col gap-3",
			children: hits.map((hit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => go(hit.url),
				className: "w-full rounded-card border border-line bg-card p-4 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs tracking-widest text-cyan uppercase",
						children: hit.kicker
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-base font-semibold",
						children: hit.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm text-muted",
						children: hit.blurb
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-2 block truncate font-mono text-xs text-muted",
						children: hit.url
					})
				]
			}) }, hit.url))
		})
	});
}
function ExternalView({ url }) {
	const go = useBrowser((state) => state.go);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		kicker: "Fuera del catálogo",
		title: "Este sitio no se incrusta",
		lede: "La edición web no mete páginas ajenas en un marco: la mayoría lo impide y el resto no sería el motor real.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
				className: "mt-0.5 size-4 text-cyan",
				"aria-hidden": true
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "break-all font-mono text-sm",
				children: url
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => go(`navegador://buscar?q=${encodeURIComponent(url)}`),
				className: "grad-fill h-11 rounded-control px-4 text-sm font-semibold text-on-grad",
				children: "Buscar en el catálogo"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					navigator.clipboard?.writeText(url);
				},
				className: "h-11 rounded-control border border-line px-4 text-sm",
				children: "Copiar dirección"
			})]
		})] })
	});
}
function MissingView({ url, title }) {
	const go = useBrowser((state) => state.go);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
		kicker: "404",
		title,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "break-all font-mono text-sm text-muted",
			children: url
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => go("navegador://inicio"),
			className: "mt-4 h-11 rounded-control border border-line px-4 text-sm",
			children: "Volver a navegar"
		})] })
	});
}
function SiteView({ site, article }) {
	const go = useBrowser((state) => state.go);
	const blockerOn = useBrowser((state) => state.blockerOn);
	const strict = useBrowser((state) => state.extensions.includes("strict"));
	const custom = useBrowser((state) => state.customRules);
	const disabled = useBrowser((state) => state.disabledCategories);
	const allowHosts = useBrowser((state) => state.allowHosts);
	const rules = collectRules(strict, custom, disabled);
	const startDownload = useBrowser((state) => state.startDownload);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto w-full max-w-3xl px-4 py-6 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs text-cyan",
				children: site.host
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs font-semibold tracking-widest text-muted uppercase",
				children: article.kicker
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl font-semibold tracking-tight",
				children: article.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-base leading-relaxed text-muted",
				children: article.standfirst
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: site.pages.map((page) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => go(`https://${site.host}${page.path}`),
					className: `h-10 rounded-control px-3 text-sm ${page.path === article.path ? "border border-cyan" : "border border-line"}`,
					children: page.kicker
				}, page.path))
			}),
			article.ads.map((ad) => {
				const blocked = blockerOn && isBlocked(ad.url, rules, site.host, allowHosts);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "mt-5 rounded-control border border-dashed border-line-strong px-4 py-3",
					children: blocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-sm text-magenta",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, {
								className: "size-4",
								"aria-hidden": true
							}),
							"Solicitud cancelada · ",
							ad.label
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							"Anuncio de demostración · ",
							ad.label,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block truncate font-mono text-xs",
								children: ad.url
							})
						]
					})
				}, ad.id);
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 space-y-4",
				children: article.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base leading-relaxed",
					children: paragraph
				}, paragraph.slice(0, 24)))
			}),
			site.id === "docs" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => startDownload("arquitectura"),
				className: "mt-6 inline-flex h-11 items-center gap-2 rounded-control border border-line px-4 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
					className: "size-4",
					"aria-hidden": true
				}), "Descargar nota"]
			}) : null,
			site.id === "pwa" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PwaDirectory, {}) : null,
			site.id === "lab" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 flex items-center gap-2 text-sm text-muted",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, {
					className: "size-4",
					"aria-hidden": true
				}), "El script propio y el anuncio de la casa entran por @@||lab.trackers^$~third-party. El resto, si es de otro dominio, se cancela."]
			}) : null
		]
	});
}
function PwaDirectory() {
	const installed = useBrowser((state) => state.installed);
	const install = useBrowser((state) => state.installPwa);
	const openApp = useBrowser((state) => state.openApp);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-6 grid gap-3",
		children: PWAS.map((app) => {
			const on = installed.includes(app.id);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between gap-3 rounded-card border border-line bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block font-medium",
					children: app.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm text-muted",
					children: app.summary
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => on ? openApp(app.id) : install(app.id),
					className: "h-11 shrink-0 rounded-control border border-line px-3 text-sm",
					children: on ? "Abrir" : "Instalar"
				})]
			}, app.id);
		})
	});
}
function StandaloneApp() {
	const id = useBrowser((state) => state.appMode);
	const openApp = useBrowser((state) => state.openApp);
	const uninstall = useBrowser((state) => state.uninstallPwa);
	const app = PWAS.find((item) => item.id === id);
	if (!app || !id) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col bg-canvas text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-center gap-2 border-b border-line px-3 py-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => openApp(null),
					className: "h-11 rounded-control px-3 text-sm",
					children: "Volver"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-sm font-semibold",
						children: app.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "Ventana de aplicación · sin pestañas"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => uninstall(id),
					className: "h-11 rounded-control px-3 text-sm text-muted",
					children: "Quitar"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-0 flex-1 overflow-auto nx-scroll",
			children: [
				id === "notas" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotesApp, {}) : null,
				id === "tareas" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TasksApp, {}) : null,
				id === "reloj" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClockApp, {}) : null,
				id === "lector" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReaderApp, {}) : null
			]
		})]
	});
}
function NotesApp() {
	const notes = useBrowser((state) => state.notes);
	const setNotes = useBrowser((state) => state.setNotes);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl px-4 py-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: "notes",
			className: "text-xs font-semibold tracking-widest text-muted uppercase",
			children: "Notas de la sesión"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			id: "notes",
			value: notes,
			onChange: (event) => setNotes(event.target.value),
			placeholder: "Escribe. Se queda en este navegador.",
			className: "mt-3 h-80 w-full resize-none rounded-card border border-line bg-card p-4 text-sm leading-relaxed"
		})]
	});
}
function TasksApp() {
	const tasks = useBrowser((state) => state.tasks);
	const add = useBrowser((state) => state.addTask);
	const toggle = useBrowser((state) => state.toggleTask);
	const [text, setText] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl px-4 py-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "flex gap-2",
			onSubmit: (event) => {
				event.preventDefault();
				if (!text.trim()) return;
				add(text.trim());
				setText("");
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: text,
				onChange: (event) => setText(event.target.value),
				placeholder: "Nueva tarea",
				"aria-label": "Nueva tarea",
				className: "h-12 min-w-0 flex-1 rounded-control border border-line bg-card px-3 text-sm"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "grad-fill h-12 rounded-control px-4 text-sm font-semibold text-on-grad",
				children: "Añadir"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 divide-y divide-line",
			children: tasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => toggle(task.id),
				className: "flex w-full items-center gap-3 py-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `grid size-5 place-items-center rounded-full border ${task.done ? "border-cyan bg-cyan text-canvas" : "border-line-strong"}`,
					children: task.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3" }) : null
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: task.done ? "text-muted line-through" : "",
					children: task.text
				})]
			}) }, task.id))
		})]
	});
}
function ClockApp() {
	const [label, setLabel] = (0, import_react.useState)("--:--:--");
	(0, import_react.useEffect)(() => {
		const tick = () => setLabel((/* @__PURE__ */ new Date()).toLocaleTimeString("es", {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit"
		}));
		tick();
		const id = window.setInterval(tick, 1e3);
		return () => window.clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-full place-items-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "grad-text font-mono text-5xl font-semibold sm:text-7xl",
			children: label
		})
	});
}
function ReaderApp() {
	const bookmarks = useBrowser((state) => state.bookmarks);
	const go = useBrowser((state) => state.go);
	const openApp = useBrowser((state) => state.openApp);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mx-auto max-w-xl px-4 py-6",
		children: bookmarks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			className: "text-sm text-muted",
			children: "No hay favoritos para leer."
		}) : bookmarks.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			className: "border-b border-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => {
					openApp(null);
					go(item.url);
				},
				className: "flex w-full items-center gap-3 py-4 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
					className: "size-4 text-magenta",
					"aria-hidden": true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block font-medium",
					children: item.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block truncate font-mono text-xs text-muted",
					children: item.url
				})] })]
			})
		}, item.id))
	});
}
function xrayLines(resolved) {
	if (resolved.kind === "site") return [
		`document ${resolved.site.host}`,
		`  h1 ${resolved.article.title}`,
		`  p standfirst`,
		...resolved.article.paragraphs.map((_, index) => `  p ${index + 1}`),
		...resolved.article.ads.map((ad) => `  aside ${ad.label}`)
	];
	return [
		`section ${resolved.title}`,
		`  url ${resolved.url}`,
		"  header",
		"  main"
	];
}
var NAV = [
	{
		label: "Dashboard",
		url: "navegador://dashboard",
		icon: LayoutDashboard
	},
	{
		label: "Navegar",
		url: "navegador://inicio",
		icon: Compass
	},
	{
		label: "Runtime OS",
		url: "runtime://kernel",
		icon: Cpu
	},
	{
		label: "Mercado",
		url: "navegador://mercado",
		icon: Store
	},
	{
		label: "VPN X",
		url: "navegador://vpn",
		icon: Shield
	},
	{
		label: "Bloqueador",
		url: "navegador://bloqueador",
		icon: Ban
	},
	{
		label: "Minería",
		url: "navegador://mineria",
		icon: Pickaxe
	},
	{
		label: "IA X",
		url: "navegador://ia",
		icon: Sparkles
	},
	{
		label: "Favoritos",
		url: "navegador://favoritos",
		icon: Star
	}
];
function BrowserShell() {
	const hydrate = useBrowser((state) => state.hydrate);
	const theme = useBrowser((state) => state.theme);
	const appMode = useBrowser((state) => state.appMode);
	const notice = useBrowser((state) => state.notice);
	const clearNotice = useBrowser((state) => state.clearNotice);
	(0, import_react.useEffect)(() => {
		hydrate();
	}, [hydrate]);
	(0, import_react.useEffect)(() => {
		document.documentElement.dataset.theme = theme;
	}, [theme]);
	(0, import_react.useEffect)(() => {
		if (!notice) return;
		const id = window.setTimeout(clearNotice, 2800);
		return () => window.clearTimeout(id);
	}, [notice, clearNotice]);
	(0, import_react.useEffect)(() => {
		function onKey(event) {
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
				const next = event.shiftKey ? (index - 1 + state.tabs.length) % state.tabs.length : (index + 1) % state.tabs.length;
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
	if (appMode) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StandaloneApp, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col overflow-hidden bg-canvas text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TitleBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sidebar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-1 flex-col",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabStrip, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toolbar, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative min-h-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Viewport, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XRay, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidePanel, {})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBar, {})
					]
				})]
			}),
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "pointer-events-none fixed bottom-16 left-1/2 z-50 max-w-sm -translate-x-1/2 rounded-control border border-line bg-card px-4 py-2 text-center text-sm shadow-lg",
				role: "status",
				children: notice
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileMenu, {})
		]
	});
}
function TitleBar() {
	const setPanel = useBrowser((state) => state.setPanel);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex h-12 shrink-0 items-center gap-2 border-b border-line px-2 sm:px-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "grid size-11 place-items-center rounded-control md:hidden",
				onClick: () => setPanel("menu"),
				"aria-label": "Abrir menú",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-7 place-items-center rounded-md grad-fill text-sm font-bold text-on-grad",
					"aria-hidden": true,
					children: "X"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-semibold tracking-tight",
					children: ["Navegador ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grad-text",
						children: "X"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "ml-auto hidden font-mono text-xs text-muted sm:block",
				children: VERSION
			})
		]
	});
}
function Sidebar() {
	const url = useBrowser((state) => activeTab(state).url);
	const go = useBrowser((state) => state.go);
	const setPanel = useBrowser((state) => state.setPanel);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: "hidden w-52 shrink-0 flex-col gap-1 border-r border-line p-2 md:flex",
		"aria-label": "Secciones",
		children: [NAV.map((item) => {
			const Icon = item.icon;
			const on = url === item.url || item.url === "navegador://inicio" && url.startsWith("navegador://buscar");
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => go(item.url),
				className: `flex h-11 items-center gap-3 rounded-control px-3 text-left text-sm ${on ? "bg-card text-fg" : "text-muted hover:bg-elev hover:text-fg"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "size-4 shrink-0",
					"aria-hidden": true
				}), item.label]
			}, item.url);
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-auto flex flex-col gap-1 border-t border-line pt-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideLink, {
					icon: History,
					label: "Historial",
					onClick: () => go("navegador://historial")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideLink, {
					icon: Download,
					label: "Descargas",
					onClick: () => setPanel("downloads")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideLink, {
					icon: Lock,
					label: "Privacy Shield",
					onClick: () => setPanel("privacy")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideLink, {
					icon: Settings,
					label: "Ajustes",
					onClick: () => go("navegador://ajustes")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideLink, {
					icon: Info,
					label: "Titularidad",
					onClick: () => go("navegador://acerca")
				})
			]
		})]
	});
}
function SideLink({ icon: Icon, label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: "flex h-11 items-center gap-3 rounded-control px-3 text-left text-sm text-muted hover:bg-elev hover:text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "size-4",
			"aria-hidden": true
		}), label]
	});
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
	const [menu, setMenu] = (0, import_react.useState)(null);
	const [listOpen, setListOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end gap-1 overflow-x-auto border-b border-line px-2 pt-2 nx-scroll",
				onDoubleClick: (event) => {
					if (event.target === event.currentTarget) newer();
				},
				children: [
					tabs.map((tab) => {
						const on = tab.id === activeId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							draggable: true,
							onDragStart: (event) => {
								event.dataTransfer.setData("text/plain", tab.id);
								event.dataTransfer.effectAllowed = "move";
							},
							onDragOver: (event) => event.preventDefault(),
							onDrop: (event) => {
								event.preventDefault();
								move(event.dataTransfer.getData("text/plain"), tab.id);
							},
							onContextMenu: (event) => {
								event.preventDefault();
								setListOpen(false);
								setMenu({
									id: tab.id,
									x: event.clientX,
									y: event.clientY
								});
							},
							onAuxClick: (event) => {
								if (event.button === 1) close(tab.id);
							},
							className: `flex h-11 items-center rounded-t-control border border-b-0 ${tab.pinned ? "max-w-36 min-w-12" : "max-w-52 min-w-28"} ${on ? "border-line bg-card" : "border-transparent"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => select(tab.id),
								className: "flex min-w-0 flex-1 items-center gap-1 truncate px-2 text-left text-xs font-medium",
								title: tab.title,
								children: [
									tab.pinned ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, {
										className: "size-3 shrink-0 text-cyan",
										"aria-hidden": true
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: tab.pinned ? tab.title.slice(0, 8) : tab.title
									}),
									tab.blocked > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0 font-mono text-magenta",
										children: tab.blocked
									}) : null
								]
							}), tab.pinned ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => close(tab.id),
								className: "grid size-9 place-items-center rounded-control",
								"aria-label": `Cerrar ${tab.title}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
							})]
						}, tab.id);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => newer(),
						className: "mb-1 grid size-11 shrink-0 place-items-center rounded-control",
						"aria-label": "Nueva pestaña",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setMenu(null);
							setListOpen((open) => !open);
						},
						className: "mb-1 grid size-11 shrink-0 place-items-center rounded-control",
						"aria-label": "Acciones de pestañas",
						"aria-expanded": listOpen,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-4" })
					})
				]
			}),
			listOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-full right-2 z-40 w-72 rounded-card border border-line bg-card p-2 shadow-lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabActions, {
					tabs,
					activeId,
					closed,
					onSelect: (id) => {
						select(id);
						setListOpen(false);
					},
					onPin: (id) => pin(id),
					onDuplicate: (id) => {
						duplicate(id);
						setListOpen(false);
					},
					onClose: (id) => close(id),
					onOthers: () => {
						closeOthers(activeId);
						setListOpen(false);
					},
					onRight: () => {
						closeRight(activeId);
						setListOpen(false);
					},
					onReopen: () => {
						reopen();
						setListOpen(false);
					}
				})
			}) : null,
			menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "fixed inset-0 z-40 cursor-default",
				"aria-label": "Cerrar menú de pestaña",
				onClick: () => setMenu(null)
			}) : null,
			menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed z-50 w-56 rounded-card border border-line bg-card p-1 shadow-lg",
				style: {
					left: Math.min(menu.x, window.innerWidth - 240),
					top: Math.min(menu.y, window.innerHeight - 280)
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
						label: "Fijar o soltar",
						onClick: () => {
							pin(menu.id);
							setMenu(null);
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
						label: "Duplicar",
						onClick: () => {
							duplicate(menu.id);
							setMenu(null);
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
						label: "Cerrar",
						onClick: () => {
							close(menu.id);
							setMenu(null);
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
						label: "Cerrar las demás",
						onClick: () => {
							closeOthers(menu.id);
							setMenu(null);
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
						label: "Cerrar a la derecha",
						onClick: () => {
							closeRight(menu.id);
							setMenu(null);
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
						label: "Reabrir la última",
						onClick: () => {
							reopen();
							setMenu(null);
						}
					})
				]
			}) : null
		]
	});
}
function MenuButton({ label, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: "flex h-11 w-full items-center rounded-control px-3 text-left text-sm hover:bg-elev",
		children: label
	});
}
function TabActions({ tabs, activeId, closed, onSelect, onPin, onDuplicate, onClose, onOthers, onRight, onReopen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex max-h-80 flex-col gap-1 overflow-auto nx-scroll",
		children: [
			tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center gap-1 rounded-control px-1 ${tab.id === activeId ? "bg-elev" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onSelect(tab.id),
						className: "min-w-0 flex-1 truncate px-2 py-2 text-left text-sm",
						children: [
							tab.pinned ? "● " : "",
							tab.title,
							tab.blocked > 0 ? ` · ${tab.blocked}` : ""
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onPin(tab.id),
						className: "grid size-10 place-items-center",
						"aria-label": tab.pinned ? "Soltar" : "Fijar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "size-3.5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onDuplicate(tab.id),
						className: "grid size-10 place-items-center",
						"aria-label": "Duplicar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onClose(tab.id),
						className: "grid size-10 place-items-center",
						"aria-label": "Cerrar",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
					})
				]
			}, tab.id)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
				label: "Cerrar las demás",
				onClick: onOthers
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
				label: "Cerrar a la derecha",
				onClick: onRight
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuButton, {
				label: closed > 0 ? `Reabrir (${closed})` : "Reabrir la última",
				onClick: onReopen
			})
		]
	});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1 border-b border-line px-2 py-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				label: "Atrás",
				onClick: back,
				disabled: !canBack,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				label: "Adelante",
				onClick: forward,
				disabled: !canForward,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				label: "Recargar",
				onClick: reload,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: `size-4 ${loading ? "animate-spin" : ""}` })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddressBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				label: bookmarked ? "Quitar favorito" : "Guardar favorito",
				onClick: toggleBookmark,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `size-4 ${bookmarked ? "fill-magenta text-magenta" : ""}` })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				label: blockerOn ? "Pausar bloqueador" : "Activar bloqueador",
				onClick: toggleBlocker,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: `size-4 ${blockerOn ? "text-magenta" : "text-muted"}` })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
				label: "IA X",
				onClick: () => setPanel("ai"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: `size-4 ${aiOpen ? "text-cyan" : ""}` })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hidden items-center gap-1 lg:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						label: theme === "dark" ? "Light Aura" : "Dark Space",
						onClick: () => setTheme(theme === "dark" ? "light" : "dark"),
						children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						label: "X-Ray",
						onClick: () => setPanel("xray"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scan, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						label: "Descargas",
						onClick: () => setPanel("downloads"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						label: "Privacy Shield",
						onClick: () => setPanel("privacy"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-4" })
					})
				]
			}),
			proxy.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden rounded-control border border-cyan px-2 py-1 font-mono text-xs text-cyan xl:inline",
				children: proxy.scheme
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden font-mono text-xs text-muted xl:inline",
				children: loadMs ? `${loadMs} ms` : ""
			})
		]
	});
}
function IconButton({ label, onClick, disabled, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		title: label,
		disabled,
		onClick,
		className: "grid size-11 shrink-0 place-items-center rounded-control text-fg disabled:opacity-35",
		children
	});
}
function AddressBar() {
	const tab = useBrowser(activeTab);
	const go = useBrowser((state) => state.go);
	const focusNonce = useBrowser((state) => state.focusNonce);
	const bookmarks = useBrowser((state) => state.bookmarks);
	const history = useBrowser((state) => state.history);
	const inputRef = (0, import_react.useRef)(null);
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	const value = draft ?? tab.url;
	(0, import_react.useEffect)(() => {
		if (focusNonce === 0) return;
		inputRef.current?.focus();
		inputRef.current?.select();
	}, [focusNonce]);
	const suggestions = (0, import_react.useMemo)(() => {
		const q = (draft ?? "").trim();
		if (!q) return SPEED_DIAL.map((item) => ({
			title: item.label,
			url: item.url,
			blurb: item.hint
		}));
		const local = [...bookmarks.map((item) => ({
			title: item.title,
			url: item.url,
			blurb: "Favorito"
		})), ...history.map((item) => ({
			title: item.title,
			url: item.url,
			blurb: "Historial"
		}))];
		const catalog = searchCatalog(q).map((hit) => ({
			title: hit.title,
			url: hit.url,
			blurb: hit.kicker
		}));
		return [...local, ...catalog].filter((item, index, all) => all.findIndex((other) => other.url === item.url) === index).filter((item) => `${item.title} ${item.url}`.toLowerCase().includes(q.toLowerCase())).slice(0, 7);
	}, [
		draft,
		bookmarks,
		history
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "relative min-w-0 flex-1",
		onSubmit: (event) => {
			event.preventDefault();
			go(value);
			setDraft(null);
			setOpen(false);
			inputRef.current?.blur();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: "sr-only",
				htmlFor: "address",
				children: "Dirección"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: "address",
				ref: inputRef,
				value,
				spellCheck: false,
				onChange: (event) => {
					setDraft(event.target.value);
					setOpen(true);
				},
				onFocus: (event) => {
					setDraft(tab.url);
					setOpen(true);
					event.currentTarget.select();
				},
				onBlur: () => {
					window.setTimeout(() => {
						setDraft(null);
						setOpen(false);
					}, 160);
				},
				className: "h-11 w-full rounded-control border border-line bg-elev pr-11 pl-3 font-mono text-xs outline-none sm:text-sm"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "absolute top-0 right-0 grid size-11 place-items-center",
				"aria-label": "Copiar la dirección",
				onMouseDown: (event) => event.preventDefault(),
				onClick: () => {
					navigator.clipboard?.writeText(tab.url);
					useBrowser.setState({ notice: "Dirección copiada" });
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4 text-muted" })
			}),
			open && suggestions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "absolute top-12 right-0 left-0 z-30 overflow-hidden rounded-control border border-line bg-card shadow-lg",
				children: suggestions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onMouseDown: (event) => event.preventDefault(),
					onClick: () => {
						go(item.url);
						setDraft(null);
						setOpen(false);
					},
					className: "flex w-full flex-col px-3 py-2 text-left hover:bg-elev",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate font-mono text-xs text-muted",
						children: item.url
					})]
				}) }, item.url))
			}) : null
		]
	});
}
function XRay() {
	const open = useBrowser((state) => state.xrayOpen);
	const url = useBrowser((state) => activeTab(state).url);
	const log = useBrowser((state) => state.requestLog);
	if (!open) return null;
	const lines = xrayLines(resolveUrl(url));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "absolute top-3 right-3 z-20 w-[min(100%-1.5rem,20rem)] rounded-card border border-line bg-card/95 p-4 backdrop-blur-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold tracking-widest text-muted uppercase",
					children: "X-Ray"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Cerrar X-Ray",
					onClick: () => useBrowser.getState().setPanel("xray", false),
					className: "grid size-8 place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "mt-3 overflow-auto font-mono text-xs leading-relaxed text-fg",
				children: lines.join("\n")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-xs text-muted",
				children: [
					log.length,
					" recursos · ",
					log.filter((item) => item.blocked).length,
					" cancelados"
				]
			})
		]
	});
}
function SlidePanel() {
	const ai = useBrowser((state) => state.aiOpen);
	const downloads = useBrowser((state) => state.downloadsOpen);
	const privacy = useBrowser((state) => state.privacyOpen);
	if (!ai && !downloads && !privacy) return null;
	const title = ai ? "IA X" : downloads ? "Descargas" : "Privacy Shield";
	const close = () => useBrowser.getState().setPanel(ai ? "ai" : downloads ? "downloads" : "privacy", false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "absolute inset-y-0 right-0 z-30 flex w-full max-w-md flex-col border-l border-line bg-canvas shadow-2xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex h-12 items-center justify-between border-b border-line px-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold",
				children: title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: close,
				className: "grid size-11 place-items-center",
				"aria-label": "Cerrar panel",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-0 flex-1 overflow-auto p-4 nx-scroll",
			children: [
				ai ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChatThread, { inputId: "ai-panel-input" }) : null,
				downloads ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DownloadsPanel, {}) : null,
				privacy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrivacyPanel, {}) : null
			]
		})]
	});
}
function DownloadsPanel() {
	const items = useBrowser((state) => state.downloads);
	const setStatus = useBrowser((state) => state.setDownloadStatus);
	const start = useBrowser((state) => state.startDownload);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => start("report"),
				className: "h-11 rounded-control border border-line text-sm",
				children: "Nueva descarga de informe"
			}),
			items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "No hay descargas en esta sesión."
			}) : null,
			items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-card border border-line p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-sm font-medium",
						children: item.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted",
						children: [
							item.status,
							" · ",
							item.progress,
							"%"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 h-1.5 overflow-hidden rounded-full bg-elev",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grad-fill h-full",
							style: { width: `${item.progress}%` }
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex gap-2",
						children: [
							item.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-10 rounded-control px-3 text-xs",
								onClick: () => setStatus(item.id, "paused"),
								children: "Pausa"
							}) : null,
							item.status === "paused" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-10 rounded-control px-3 text-xs",
								onClick: () => setStatus(item.id, "active"),
								children: "Seguir"
							}) : null,
							item.status !== "done" && item.status !== "canceled" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-10 rounded-control px-3 text-xs",
								onClick: () => setStatus(item.id, "canceled"),
								children: "Cancelar"
							}) : null
						]
					})
				]
			}, item.id))
		]
	});
}
function PrivacyPanel() {
	const blockerOn = useBrowser((state) => state.blockerOn);
	const toggle = useBrowser((state) => state.toggleBlocker);
	const clear = useBrowser((state) => state.clearHistory);
	const go = useBrowser((state) => state.go);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3 text-sm leading-relaxed",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "El escudo de esta edición web controla el bloqueador del catálogo y puede vaciar el historial local. No altera la huella del navegador anfitrión." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: toggle,
				className: "h-11 rounded-control border border-line",
				children: ["Bloqueador ", blockerOn ? "activo" : "en pausa"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: clear,
				className: "h-11 rounded-control border border-line",
				children: "Vaciar historial"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => go("navegador://ajustes"),
				className: "h-11 rounded-control border border-line",
				children: "Abrir ajustes de proxy"
			})
		]
	});
}
function StatusBar() {
	const blockerOn = useBrowser((state) => state.blockerOn);
	const total = useBrowser((state) => state.blockedTotal);
	const theme = useBrowser((state) => state.theme);
	const latency = useBrowser((state) => state.extensions.includes("latency"));
	const loadMs = useBrowser((state) => state.loadMs);
	const vpn = useBrowser((state) => state.vpnNode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "flex h-9 shrink-0 items-center gap-3 overflow-hidden border-t border-line px-3 font-mono text-xs text-muted",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate",
				children: blockerOn ? `bloqueador ${total}` : "bloqueador en pausa"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden sm:inline",
				children: theme === "dark" ? "Dark Space" : "Light Aura"
			}),
			vpn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "vpn demo" }) : null,
			latency ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loadMs ? `${loadMs} ms` : "midiendo" }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-auto hidden md:inline",
				children: "edición web"
			})
		]
	});
}
function MobileMenu() {
	const open = useBrowser((state) => state.menuOpen);
	const go = useBrowser((state) => state.go);
	const setPanel = useBrowser((state) => state.setPanel);
	if (!open) return null;
	const items = [
		...NAV.map((item) => ({
			label: item.label,
			run: () => go(item.url)
		})),
		{
			label: "Historial",
			run: () => go("navegador://historial")
		},
		{
			label: "Descargas",
			run: () => setPanel("downloads")
		},
		{
			label: "Privacy Shield",
			run: () => setPanel("privacy")
		},
		{
			label: "X-Ray",
			run: () => setPanel("xray", true)
		},
		{
			label: "Ajustes",
			run: () => go("navegador://ajustes")
		},
		{
			label: "Titularidad",
			run: () => go("navegador://acerca")
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-40 bg-canvas md:hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-12 items-center justify-between border-b border-line px-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold",
				children: "Navegador X"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "Cerrar menú",
				className: "grid size-11 place-items-center",
				onClick: () => setPanel("menu", false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-1 p-3",
			children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: item.run,
				className: "h-12 rounded-control px-3 text-left text-base",
				children: item.label
			}, item.label))
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrowserShell, {});
}
//#endregion
export { Home as component };
