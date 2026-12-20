import { mt as resolve } from "../../../chunks/internal.js";
import "../../../chunks/paths.js";
// src/routes/robots.txt/+server.ts
var prerender = true;
var GET = ({ url }) => new Response([
	"User-agent: *",
	"Allow: /",
	"",
	`Sitemap: ${new URL(resolve("/sitemap.xml"), url).href}`,
	""
].join("\n"), { headers: {
	"cache-control": "public, max-age=3600",
	"content-type": "text/plain; charset=utf-8"
} });
export { GET, prerender };

//# sourceMappingURL=_server.ts.js.map