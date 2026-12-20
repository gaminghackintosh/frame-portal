// empty during dev
export const immutable = [];
export const prerendered = [];

export const assets = [
	{"path":".DS_Store"},
	{"path":".nojekyll"},
	{"path":"500px-Svelte_Logo.png"},
	{"path":"apple-touch-icon.png"},
	{"path":"favicon-96x96.png"},
	{"path":"favicon.ico"},
	{"path":"favicon.svg"},
	{"path":"site.webmanifest"},
	{"path":"web-app-manifest-192x192.png"},
	{"path":"web-app-manifest-512x512.png"}
];

export const routes = [
	{"id":"/","page":true,"endpoint":false},
	{"id":"/api","page":true,"endpoint":false},
	{"id":"/docs","page":true,"endpoint":false},
	{"id":"/frame","page":true,"endpoint":false},
	{"id":"/playground","page":true,"endpoint":false},
	{"id":"/robots.txt","page":false,"endpoint":true},
	{"id":"/sitemap.xml","page":false,"endpoint":true}
];