export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "frame-portal/_app",
	assets: new Set([".DS_Store",".nojekyll","500px-Svelte_Logo.png","apple-touch-icon.png","favicon-96x96.png","favicon.ico","favicon.svg","site.webmanifest","web-app-manifest-192x192.png","web-app-manifest-512x512.png"]),
	mime_types: {".png":"image/png",".ico":"image/x-icon",".svg":"image/svg+xml",".webmanifest":"application/manifest+json"},
	client: {start:"_app/immutable/entry/start.TK5IedOi.js",app:"_app/immutable/entry/app.Cvu9liNV.js",imports:["_app/immutable/entry/start.TK5IedOi.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/R788qrqa.js","_app/immutable/chunks/jBkY0SdY.js","_app/immutable/chunks/TG5lF8XT.js","_app/immutable/chunks/DzYVk-gV.js","_app/immutable/chunks/qBt_TpDw.js","_app/immutable/entry/app.Cvu9liNV.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js')),
		__memo(() => import('./nodes/6.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/api",
			pattern: /^\/api\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/docs",
			pattern: /^\/docs\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/frame",
			pattern: /^\/frame\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		},
		{
			id: "/playground",
			pattern: /^\/playground\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 6 },
			endpoint: null
		},
		{
			id: "/robots.txt",
			pattern: /^\/robots\.txt\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/robots.txt/_server.ts.js'))
		},
		{
			id: "/sitemap.xml",
			pattern: /^\/sitemap\.xml\/?$/,
			params: [],
			page: null,
			endpoint: __memo(() => import('./entries/endpoints/sitemap.xml/_server.ts.js'))
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
