export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "frame-portal/_app",
	assets: new Set([".DS_Store",".nojekyll","500px-Svelte_Logo.png","apple-touch-icon.png","favicon-96x96.png","favicon.ico","favicon.svg","site.webmanifest","web-app-manifest-192x192.png","web-app-manifest-512x512.png"]),
	mime_types: {".png":"image/png",".ico":"image/x-icon",".svg":"image/svg+xml",".webmanifest":"application/manifest+json",".txt":"text/plain",".xml":"text/xml"},
	client: {start:"_app/immutable/entry/start.TK5IedOi.js",app:"_app/immutable/entry/app.Cvu9liNV.js",imports:["_app/immutable/entry/start.TK5IedOi.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/R788qrqa.js","_app/immutable/chunks/jBkY0SdY.js","_app/immutable/chunks/TG5lF8XT.js","_app/immutable/chunks/DzYVk-gV.js","_app/immutable/chunks/qBt_TpDw.js","_app/immutable/entry/app.Cvu9liNV.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js'))
	],
	remotes: {
		
	},
	routes: [
		
	],
	prerendered_routes: new Set(["/frame-portal/","/frame-portal/robots.txt","/frame-portal/sitemap.xml","/frame-portal/docs/","/frame-portal/api/","/frame-portal/playground/","/frame-portal/frame/"]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
