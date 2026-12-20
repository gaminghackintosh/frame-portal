import { mt as resolve, pt as asset } from "./internal.js";
import { c as escape_html, i as head, n as derived, s as attr } from "./server2.js";
import "./paths.js";
import { t as page } from "./state.js";
// src/routes/_components/SeoHead.svelte
function SeoHead($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { title, description, noindex = false, softwareSourceCode = false } = $$props;
		const canonicalPath = derived(() => page.route.id === "/" ? resolve("/") : `${resolve(page.route.id ?? "/")}/`);
		const canonicalUrl = derived(() => new URL(canonicalPath(), page.url.href).href);
		const socialImageUrl = derived(() => new URL(asset("web-app-manifest-512x512.png"), page.url.href).href);
		head("l4c9pv", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>${escape_html(title)}</title>`);
			});
			$$renderer.push(`<meta name="description"${attr("content", description)}/> <link rel="canonical"${attr("href", canonicalUrl())}/> <meta property="og:type" content="website"/> <meta property="og:locale" content="en_US"/> <meta property="og:site_name" content="frame-portal"/> <meta property="og:title"${attr("content", title)}/> <meta property="og:description"${attr("content", description)}/> <meta property="og:url"${attr("content", canonicalUrl())}/> <meta property="og:image"${attr("content", socialImageUrl())}/> <meta property="og:image:alt" content="frame-portal application icon"/> <meta property="og:image:width" content="512"/> <meta property="og:image:height" content="512"/> <meta name="twitter:card" content="summary"/> <meta name="twitter:title"${attr("content", title)}/> <meta name="twitter:description"${attr("content", description)}/> <meta name="twitter:image"${attr("content", socialImageUrl())}/> <meta name="twitter:image:alt" content="frame-portal application icon"/> `);
			if (noindex) $$renderer.push(`<!--[0--><meta name="robots" content="noindex, nofollow"/>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> `);
			if (softwareSourceCode) {
				$$renderer.push(`<!--[0--><script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        "name": "frame-portal",
        "codeRepository": "https://github.com/gaminghackintosh/frame-portal",
        "programmingLanguage": ["TypeScript", "Svelte"],
        "runtimePlatform": "Svelte 5",
        "license": "https://opensource.org/licenses/MIT"
      }
    <\/script>`);
				$$renderer.push(`<!---->`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		});
	});
}
export { SeoHead as t };

//# sourceMappingURL=SeoHead.js.map