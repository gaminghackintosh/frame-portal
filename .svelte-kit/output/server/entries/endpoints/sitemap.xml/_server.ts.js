import { mt as resolve } from "../../../chunks/internal.js";
import "../../../chunks/paths.js";
// src/routes/sitemap.xml/+server.ts
var prerender = true;
var publicPaths = [
	"/",
	"/docs",
	"/api",
	"/playground"
];
var GET = ({ url }) => {
	const body = [
		"<?xml version=\"1.0\" encoding=\"UTF-8\"?>",
		"<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">",
		publicPaths.map((path) => {
			const location = path === "/" ? resolve(path) : `${resolve(path)}/`;
			return `  <url><loc>${new URL(location, url).href}</loc></url>`;
		}).join("\n"),
		"</urlset>",
		""
	].join("\n");
	return new Response(body, { headers: {
		"cache-control": "public, max-age=3600",
		"content-type": "application/xml; charset=utf-8"
	} });
};
export { GET, prerender };

//# sourceMappingURL=_server.ts.js.map