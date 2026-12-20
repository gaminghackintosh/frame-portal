import { mt as resolve, pt as asset } from "../../../chunks/internal.js";
import { c as escape_html, r as ensure_array_like, s as attr } from "../../../chunks/server2.js";
import "../../../chunks/paths.js";
import "../../../chunks/state.js";
import "../../../chunks/navigation.js";
import { n as portalChannel } from "../../../chunks/ferry.svelte.js";
import { t as SeoHead } from "../../../chunks/SeoHead.js";
import { t as SiteFooter } from "../../../chunks/SiteFooter.js";
// src/routes/playground/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const logoUrl = asset("web-app-manifest-192x192.png");
		let seam = "desk";
		let id = "notes";
		let placement = "slot";
		let side = "left";
		let logs = [];
		portalChannel("playground").on("*", (data, from) => {
			logs = [{
				time: (/* @__PURE__ */ new Date()).toLocaleTimeString(),
				event: "*",
				data,
				from
			}, ...logs.slice(0, 49)];
		});
		SeoHead($$renderer, {
			title: "Playground — frame-portal",
			description: "Try frame-portal in an interactive Svelte playground: configure iframe transfers and test BroadcastChannel messaging."
		});
		$$renderer.push(`<!----> <main class="playground svelte-j6hxly"><header class="topbar svelte-j6hxly"><a class="wordmark svelte-j6hxly"${attr("href", resolve("/"))}><img${attr("src", logoUrl)} alt="" width="28" height="28" class="svelte-j6hxly"/> <span>frame-portal</span></a> <nav class="topnav svelte-j6hxly" aria-label="Primary"><a${attr("href", resolve("/#demo"))} class="svelte-j6hxly">Demo</a> <a${attr("href", `${resolve("/docs")}/`)} class="svelte-j6hxly">Docs</a> <a${attr("href", `${resolve("/api")}/`)} class="svelte-j6hxly">API</a> <a${attr("href", `${resolve("/playground")}/`)} class="active svelte-j6hxly">Playground</a></nav> <button class="theme-toggle svelte-j6hxly">${escape_html("Light")}</button></header> <section class="doc-head svelte-j6hxly"><p class="kicker svelte-j6hxly">Playground</p> <h1 class="svelte-j6hxly">Test &amp; configure</h1> <p class="lede svelte-j6hxly">Configure seam, id and placement, then test the event bus with live
      logging.</p></section> <section class="config svelte-j6hxly"><h2 class="svelte-j6hxly">Configuration</h2> <div class="form-grid svelte-j6hxly"><div class="form-group svelte-j6hxly"><label for="seam" class="svelte-j6hxly">Seam</label> <input id="seam" type="text"${attr("value", seam)} placeholder="desk" class="svelte-j6hxly"/></div> <div class="form-group svelte-j6hxly"><label for="id" class="svelte-j6hxly">ID</label> <input id="id" type="text"${attr("value", id)} placeholder="notes" class="svelte-j6hxly"/></div> <div class="form-group svelte-j6hxly"><label for="placement" class="svelte-j6hxly">Placement</label> `);
		$$renderer.select({
			id: "placement",
			value: placement,
			class: ""
		}, ($$renderer) => {
			$$renderer.option({ value: "slot" }, ($$renderer) => {
				$$renderer.push(`slot`);
			});
			$$renderer.option({ value: "drop" }, ($$renderer) => {
				$$renderer.push(`drop`);
			});
		}, "svelte-j6hxly");
		$$renderer.push(`</div> <div class="form-group svelte-j6hxly"><label for="side" class="svelte-j6hxly">Source side</label> `);
		$$renderer.select({
			id: "side",
			value: side,
			class: ""
		}, ($$renderer) => {
			$$renderer.option({ value: "left" }, ($$renderer) => {
				$$renderer.push(`left`);
			});
			$$renderer.option({ value: "right" }, ($$renderer) => {
				$$renderer.push(`right`);
			});
		}, "svelte-j6hxly");
		$$renderer.push(`</div></div> <div class="actions svelte-j6hxly"><button class="btn primary svelte-j6hxly">Open demo</button> <button class="btn svelte-j6hxly">Reset</button></div></section> <section class="bus-test svelte-j6hxly"><h2 class="svelte-j6hxly">Event bus test</h2> <p>Using <code>portalChannel('playground')</code> — send a test message and watch
      it arrive.</p> <div class="actions svelte-j6hxly"><button class="btn svelte-j6hxly">Send test message</button> <button class="btn svelte-j6hxly">Clear logs</button></div> <div class="log-panel svelte-j6hxly">`);
		if (logs.length === 0) $$renderer.push(`<!--[0--><p class="empty-logs svelte-j6hxly">No messages yet — click "Send test message"</p>`);
		else {
			$$renderer.push(`<!--[-1--><div class="log-list svelte-j6hxly"><!--[-->`);
			const each_array = ensure_array_like(logs);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let log = each_array[$$index];
				$$renderer.push(`<div class="log-entry svelte-j6hxly"><span class="log-time svelte-j6hxly">${escape_html(log.time)}</span> <span class="log-event svelte-j6hxly">${escape_html(log.event)}</span> `);
				if (log.from) $$renderer.push(`<!--[0--><span class="log-from svelte-j6hxly">from ${escape_html(log.from.slice(0, 8))}…</span>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> <span class="log-data svelte-j6hxly">${escape_html(JSON.stringify(log.data))}</span></div>`);
			}
			$$renderer.push(`<!--]--></div>`);
		}
		$$renderer.push(`<!--]--></div></section></main> `);
		SiteFooter($$renderer, {});
		$$renderer.push(`<!---->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map