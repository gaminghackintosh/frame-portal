import { c as escape_html, n as derived, s as attr, t as attr_class } from "../../../chunks/server2.js";
import "../../../chunks/state.js";
import { t as SeoHead } from "../../../chunks/SeoHead.js";
import { n as portalChannel, r as registerPortalView, t as getTransferStats } from "../../../chunks/ferry.svelte.js";
// src/routes/frame/Notes.svelte
function Notes($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { note, update } = $$props;
		$$renderer.push(`<section class="note svelte-1pm9ky5"><div class="handle svelte-1pm9ky5" data-portal-handle=""><span class="dot svelte-1pm9ky5"></span> <span class="dot svelte-1pm9ky5"></span> <span class="dot svelte-1pm9ky5"></span> <span class="label svelte-1pm9ky5">Notes</span></div> <div class="content svelte-1pm9ky5"><label class="svelte-1pm9ky5"><span>Title</span> <input${attr("value", note.title)} class="svelte-1pm9ky5"/></label> <label class="svelte-1pm9ky5"><span>Note</span> <textarea rows="4" class="svelte-1pm9ky5">`);
		const $$body = escape_html(note.text);
		if ($$body) $$renderer.push(`${$$body}`);
		$$renderer.push(`</textarea></label> <button class="svelte-1pm9ky5">Tapped ${escape_html(note.count)} times</button></div></section>`);
	});
}
// src/routes/frame/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let side = "frame";
		const isSource = derived(() => false);
		let note = {
			title: "A note in transit",
			text: "Edit me, then pull the top bar across the seam.",
			count: 0
		};
		let status = "";
		const bus = portalChannel("desk");
		bus.on("arrived", () => status = "peer frame got it");
		let pings = 0;
		let presentNow = false;
		let busStats = {
			sent: 0,
			received: 0,
			peers: 0
		};
		let transferStats = getTransferStats("desk", "notes");
		bus.on("ping", (_data, from) => {
			pings += 1;
			status = `ping #${pings} from ${from}`;
			bus.send("pong", pings);
		});
		bus.on("pong", (_data, from) => {
			status = `pong from ${from}`;
		});
		portalChannel("ui").on("theme", (value) => {
			const next = value === "dark" ? "dark" : "light";
			document.documentElement.dataset.theme = next;
			try {
				localStorage.setItem("frame-portal-theme", next);
			} catch {}
		});
		registerPortalView({
			seam: "desk",
			id: "notes"
		}, Notes, (state) => ({
			note: state,
			update: (change) => change(state)
		}));
		SeoHead($$renderer, {
			title: `${side} frame — frame-portal`,
			description: "Interactive iframe transfer demo.",
			noindex: true
		});
		$$renderer.push(`<!----> <main${attr_class("frame svelte-f0nm3a", void 0, { "destination": !isSource() })}><p class="seam-label svelte-f0nm3a">${escape_html(isSource() ? "SOURCE" : "DESTINATION")}</p> <div class="stage svelte-f0nm3a"><div class="card svelte-f0nm3a">`);
		if (isSource()) {
			$$renderer.push("<!--[0-->");
			Notes($$renderer, {
				note,
				update: (change) => change(note)
			});
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (!isSource()) $$renderer.push(`<!--[0--><p class="empty svelte-f0nm3a" aria-hidden="true">Drop the note here.</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="dock svelte-f0nm3a"><span>dock</span></div></div> <div class="console svelte-f0nm3a"><button class="ping svelte-f0nm3a">Ping peer</button> <span${attr_class("chip svelte-f0nm3a", void 0, { "on": presentNow })}>present: ${escape_html("no")}</span> <span class="chip svelte-f0nm3a">bus: ${escape_html(busStats.sent)} tx / ${escape_html(busStats.received)} rx</span> `);
		if (transferStats) $$renderer.push(`<!--[0--><span class="chip svelte-f0nm3a">transfer: ${escape_html(transferStats.average.toFixed(1))}ms</span>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <p class="status svelte-f0nm3a">${escape_html(status)}</p></main>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map