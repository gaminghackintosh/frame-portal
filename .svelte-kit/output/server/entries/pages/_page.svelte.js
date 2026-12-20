import { mt as resolve, pt as asset } from "../../chunks/internal.js";
import { c as escape_html, r as ensure_array_like, s as attr } from "../../chunks/server2.js";
import "../../chunks/paths.js";
import "../../chunks/state.js";
import "../../chunks/navigation.js";
import { n as portalChannel } from "../../chunks/ferry.svelte.js";
import { t as SeoHead } from "../../chunks/SeoHead.js";
import { t as SiteFooter } from "../../chunks/SiteFooter.js";
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const logoUrl = asset("web-app-manifest-192x192.png");
		const bus = portalChannel("ui");
		let theme = typeof document !== "undefined" && document.documentElement.dataset.theme === "dark" ? "dark" : "light";
		bus.on("theme", (value) => {
			const next = value === "dark" ? "dark" : "light";
			document.documentElement.dataset.theme = next;
			theme = next;
		});
		const placements = [{
			value: "slot",
			label: "Dock to center"
		}, {
			value: "drop",
			label: "Stay where dropped"
		}];
		let placement = "slot";
		const features = [
			{
				title: "Live transfer",
				text: "During one pointer gesture the component unmounts in one frame and mounts in another — no reload, no postMessage plumbing.",
				code: "{@attach portal({ seam, id, state })}"
			},
			{
				title: "State snapshots",
				text: "Only your $state crosses the boundary, as a structuredClone snapshot. The receiving frame mounts its own copy of the component.",
				code: "snapshot: structuredClone($state.snapshot(state))"
			},
			{
				title: "Ping-pong returns",
				text: "Drag back before release and the component returns mid-gesture; edits made on the way merge into your state.",
				code: "onReturn · onFinish({ placed })"
			},
			{
				title: "Drop targets",
				text: "Mark zones with portalTarget: hover highlighting, accept(state) validation, and the component lands inside the zone.",
				code: "{@attach portalTarget({ seam, accept })}"
			},
			{
				title: "Event bus",
				text: "portalChannel(seam) is a pub/sub channel shared by every frame — presence, edits, custom payloads, wildcard listeners.",
				code: "bus.send('note:edited', data)"
			},
			{
				title: "Drop animation",
				text: "A clone of the card flies from the release point to its final slot (~220 ms) while the real component appears.",
				code: "animateDrop() — Web Animations API"
			},
			{
				title: "Performance metrics",
				text: "Every cross-frame transfer is timed automatically. getTransferStats reports average, min, max and sample count per view.",
				code: "getTransferStats('desk', 'notes')"
			},
			{
				title: "Bus statistics",
				text: "portalStats(seam) counts sent/received messages and records peer frame IDs seen on the channel.",
				code: "portalStats('desk') → { sent, received, peers }"
			},
			{
				title: "Animation helpers",
				text: "portalScale, portalFade and portalSlide run Web Animations on any element — handy for enter/exit effects around transfers.",
				code: "portalScale(el, 1.1, { duration: 200 })"
			},
			{
				title: "Pre-flight validation",
				text: "validatePortalTransfer checks the local record before you start a gesture — catches missing hosts, disabled portal() and double-drags.",
				code: "validatePortalTransfer('desk', 'notes')"
			},
			{
				title: "Debug logging",
				text: "portalDebug(seam, id, event, data) writes tagged console lines, so transfer lifecycles are traceable end to end.",
				code: "portalDebug('desk', 'notes', 'received')"
			}
		];
		const steps = [
			"pointerdown on the handle — gesture id, offset and size are captured",
			"pointer crosses the iframe edge — a transfer message with a state snapshot goes over BroadcastChannel",
			"the receiving frame mounts its registered view and confirms with accepted",
			"release decides: drop into a slot, a target zone, or bounce back home"
		];
		const limits = [
			"Same-origin sibling iframes on one page",
			"State must survive structuredClone",
			"Both frames register the same { seam, id }",
			"Two frames per gesture — drop, then pick up again",
			"Svelte 5.29+"
		];
		SeoHead($$renderer, {
			title: "frame-portal — move Svelte components across iframes",
			description: "Move live Svelte 5 components between same-origin iframes with state snapshots, drag-and-drop targets and BroadcastChannel messaging.",
			softwareSourceCode: true
		});
		$$renderer.push(`<!----> <main class="svelte-1uha8ag"><header class="topbar svelte-1uha8ag"><a class="wordmark svelte-1uha8ag"${attr("href", resolve("/"))}><img${attr("src", logoUrl)} alt="logotype" width="28" height="28" class="svelte-1uha8ag"/> <span class="svelte-1uha8ag">frame-portal</span></a> <nav class="topnav svelte-1uha8ag" aria-label="Primary"><a${attr("href", resolve("/#demo"))} class="svelte-1uha8ag">Demo</a> <a${attr("href", `${resolve("/docs")}/`)} class="svelte-1uha8ag">Docs</a> <a${attr("href", `${resolve("/api")}/`)} class="svelte-1uha8ag">API</a> <a${attr("href", `${resolve("/playground")}/`)} class="svelte-1uha8ag">Playground</a></nav> <button class="theme-toggle svelte-1uha8ag">${escape_html(theme === "dark" ? "Light" : "Dark")}</button></header> <section class="hero svelte-1uha8ag"><div class="hero-copy svelte-1uha8ag"><p class="eyebrow svelte-1uha8ag">Svelte 5 · same-origin iframes</p> <h1 class="svelte-1uha8ag">Components that<br class="svelte-1uha8ag"/><span class="serif svelte-1uha8ag">cross the seam.</span></h1> <p class="intro svelte-1uha8ag">portal hands a live component from one iframe to another during a single
        pointer gesture. The receiving frame mounts its own copy with a
        structured-clone snapshot of your state — the DOM never travels.</p> <div class="hero-actions svelte-1uha8ag"><a class="btn primary svelte-1uha8ag" href="#demo">Try the demo</a> <a class="btn ghost svelte-1uha8ag" href="#quickstart">Quickstart</a></div> <p class="install-hint svelte-1uha8ag"><code class="svelte-1uha8ag">npm i frame-portal</code> — zero dependencies</p></div> <div class="seam-visual svelte-1uha8ag" aria-hidden="true"><div class="sv-panel svelte-1uha8ag"><span class="sv-tag svelte-1uha8ag">frame A</span></div> <div class="sv-seam svelte-1uha8ag"></div> <div class="sv-panel svelte-1uha8ag"><span class="sv-tag svelte-1uha8ag">frame B</span></div> <div class="sv-card svelte-1uha8ag"></div></div></section> <section class="demo svelte-1uha8ag" id="demo"><div class="section-head svelte-1uha8ag"><p class="kicker svelte-1uha8ag">01 · Live demo</p> <h2 class="svelte-1uha8ag">Two frames, one note</h2></div> <div class="mode svelte-1uha8ag" aria-label="Drop placement"><span class="svelte-1uha8ag">After drop:</span> <!--[-->`);
		const each_array = ensure_array_like(placements);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let option = each_array[$$index];
			$$renderer.push(`<a${attr("href", resolve(`/?placement=${option.value}`))}${attr("aria-current", option.value === placement ? "page" : void 0)} class="svelte-1uha8ag">${escape_html(option.label)}</a>`);
		}
		$$renderer.push(`<!--]--></div> <div class="frames svelte-1uha8ag" aria-label="Two same-origin demo frames"><!--[-->`);
		const each_array_1 = ensure_array_like(["left", "right"]);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let side = each_array_1[$$index_1];
			$$renderer.push(`<article class="svelte-1uha8ag"><h3 class="svelte-1uha8ag">${escape_html(side === "left" ? "Source frame" : "Destination frame")}</h3> <iframe${attr("title", `${side} frame`)}${attr("src", `${resolve("/frame")}/?side=${side}&placement=${placement}`)} class="svelte-1uha8ag"></iframe></article>`);
		}
		$$renderer.push(`<!--]--></div> <p class="hint svelte-1uha8ag">Grab the note's top bar and move it between the frames. Try the <strong class="svelte-1uha8ag">dock</strong> (rejects at 5 taps) and the <strong class="svelte-1uha8ag">vault</strong> (accepts only at 2+ taps) — hover shows accept/reject live. Hit <strong class="svelte-1uha8ag">Ping peer</strong> for the event bus, <strong class="svelte-1uha8ag">Scale / Fade / Slide</strong> for the animation helpers, and watch the <code class="svelte-1uha8ag">portalIsPresent</code>, bus and transfer-time chips update as you
      work.</p></section> <section class="features svelte-1uha8ag" id="features"><div class="section-head svelte-1uha8ag"><p class="kicker svelte-1uha8ag">02 · Capabilities</p> <h2 class="svelte-1uha8ag">More than drag &amp; drop</h2></div> <div class="feature-grid svelte-1uha8ag"><!--[-->`);
		const each_array_2 = ensure_array_like(features);
		for (let i = 0, $$length = each_array_2.length; i < $$length; i++) {
			let feature = each_array_2[i];
			$$renderer.push(`<article class="feature svelte-1uha8ag"><p class="feature-num svelte-1uha8ag">${escape_html(String(i + 1).padStart(2, "0"))}</p> <h3 class="svelte-1uha8ag">${escape_html(feature.title)}</h3> <p class="svelte-1uha8ag">${escape_html(feature.text)}</p> <code class="svelte-1uha8ag">${escape_html(feature.code)}</code></article>`);
		}
		$$renderer.push(`<!--]--></div></section> <section class="protocol svelte-1uha8ag" id="how"><div class="section-head svelte-1uha8ag"><p class="kicker svelte-1uha8ag">03 · Under the hood</p> <h2 class="svelte-1uha8ag">The transfer protocol</h2></div> <ol class="steps svelte-1uha8ag"><!--[-->`);
		const each_array_3 = ensure_array_like(steps);
		for (let i = 0, $$length = each_array_3.length; i < $$length; i++) {
			let step = each_array_3[i];
			$$renderer.push(`<li class="svelte-1uha8ag"><span class="step-num svelte-1uha8ag">${escape_html(i + 1)}</span> <p class="svelte-1uha8ag">${escape_html(step)}</p></li>`);
		}
		$$renderer.push(`<!--]--></ol></section> <section class="quickstart svelte-1uha8ag" id="quickstart"><div class="section-head svelte-1uha8ag"><p class="kicker svelte-1uha8ag">04 · Quickstart</p> <h2 class="svelte-1uha8ag">Up and running</h2></div> <pre class="svelte-1uha8ag"><code class="svelte-1uha8ag">npm i frame-portal

// in EVERY participating iframe, before transfers can arrive
registerPortalView({ seam: 'desk', id: 'notes' }, Notes, (state) => ({
  note: state,
  update: (change) => change(state)
}));

// host element — present: true in the owner frame only
&lt;div {@attach portal({ seam: 'desk', id: 'notes', state: note, present: isSource })}>
  {#if isSource}&lt;Notes note={note} update={(c) => c(note)} />{/if}
&lt;/div></code></pre></section> <section class="limits svelte-1uha8ag"><p class="kicker svelte-1uha8ag">Good to know</p> <ul class="svelte-1uha8ag"><!--[-->`);
		const each_array_4 = ensure_array_like(limits);
		for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
			let limit = each_array_4[$$index_4];
			$$renderer.push(`<li class="svelte-1uha8ag">${escape_html(limit)}</li>`);
		}
		$$renderer.push(`<!--]--></ul></section></main> `);
		SiteFooter($$renderer, {});
		$$renderer.push(`<!---->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map