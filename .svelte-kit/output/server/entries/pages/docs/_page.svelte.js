import { mt as resolve, pt as asset } from "../../../chunks/internal.js";
import { c as escape_html, r as ensure_array_like, s as attr } from "../../../chunks/server2.js";
import "../../../chunks/paths.js";
import { t as SeoHead } from "../../../chunks/SeoHead.js";
import { t as SiteFooter } from "../../../chunks/SiteFooter.js";
// src/routes/docs/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const logoUrl = asset("web-app-manifest-192x192.png");
		const snippets = {
			install: `npm install frame-portal`,
			quickstart: `<script lang="ts">
  import { portal, registerPortalView } from 'frame-portal';
  import Notes, { type NoteState } from './Notes.svelte';

  type NoteProps = {
    note: NoteState;
    update: (change: (note: NoteState) => void) => void;
  };

  const present = true; // Set to false in the receiving iframe.
  let note = $state<NoteState>({ title: 'Notes', text: '', count: 0 });

  registerPortalView<NoteState, NoteProps>(
    { seam: 'desk', id: 'notes' },
    Notes,
    (state) => ({
      note: state,
      update: (change) => change(state),
    }),
  );
  <\/script>

<div
  {@attach portal({
    seam: 'desk',
    id: 'notes',
    state: note,
    present,
    handle: '[data-portal-handle]',
    placement: 'slot',
  })}
>
  {#if present}<Notes note={note} update={(change) => change(note)} />{/if}
</div>`,
			target: `<div class="inbox" {@attach portalTarget({
  seam: 'desk',
  id: 'notes',
  accept: (state) => (state as { count: number }).count < 5,
  onDrop: (state) => console.log('dropped', state),
})}>
  Drop notes here
</div>

<style>
  .inbox[data-portal-hover] { outline: 2px solid var(--accent); }
  .inbox[data-portal-hover-rejected] { outline: 2px solid var(--reject); }
</style>`,
			channel: `import { portalChannel } from 'frame-portal';

const bus = portalChannel('desk');
bus.send('note:edited', { id: 'notes' });
bus.on('note:edited', (data, from) => console.log('edited in', from));
bus.on('*', (data, from) => console.log('event from', from, data));`,
			helpers: `import { portalIsPresent, portalSnapshot, portalStats } from 'frame-portal';

portalIsPresent('desk', 'notes');   // true while this frame owns/mounted it
portalSnapshot<NoteState>('desk', 'notes'); // current local state or undefined

// New: Statistics and debugging
const stats = portalStats('desk');
console.log('Sent:', stats.sent, 'Received:', stats.received);`,
			animations: `import { portalScale, portalFade, portalSlide } from 'frame-portal';

// Animate components during transfer
portalScale(element, 1.1, { duration: 200 });
portalFade(element, 0.5, { duration: 300 });
portalSlide(element, 'right', 20, { duration: 300 });`,
			validation: `import { validatePortalTransfer } from 'frame-portal';

const result = validatePortalTransfer('desk', 'notes');
if (result.valid) {
  console.log('Transfer can start');
} else {
  console.log('Cannot transfer:', result.reason);
}`,
			performance: `import { recordTransferTime, getTransferStats } from 'frame-portal';

// Record transfer duration
recordTransferTime('desk', 'notes', 150); // milliseconds

// Get performance stats
const stats = getTransferStats('desk', 'notes');
console.log('Average:', stats?.average, 'ms');
console.log('Min:', stats?.min, 'ms');
console.log('Max:', stats?.max, 'ms');`
		};
		const toc = [
			["install", "Install"],
			["concepts", "Concepts"],
			["quickstart", "Quickstart"],
			["api", "API reference"],
			["protocol", "Transfer protocol"],
			["styling", "Styling hooks"],
			["recipes", "Recipes"],
			["limits", "Limitations"]
		];
		SeoHead($$renderer, {
			title: "Documentation — frame-portal",
			description: "Learn how to transfer Svelte 5 components across same-origin iframes with portal(), registered views, drop targets and event channels."
		});
		$$renderer.push(`<!----> <main class="docs svelte-1xmjmrw"><header class="topbar svelte-1xmjmrw"><a class="wordmark svelte-1xmjmrw"${attr("href", resolve("/"))}><img${attr("src", logoUrl)} alt="" width="28" height="28" class="svelte-1xmjmrw"/> <span>frame-portal</span></a> <nav class="topnav svelte-1xmjmrw" aria-label="Primary"><a${attr("href", resolve("/#demo"))} class="svelte-1xmjmrw">Demo</a> <a${attr("href", `${resolve("/docs")}/`)} class="active svelte-1xmjmrw">Docs</a></nav> <button class="theme-toggle svelte-1xmjmrw">${escape_html("Dark")}</button></header> <section class="doc-head svelte-1xmjmrw"><p class="kicker svelte-1xmjmrw">Documentation</p> <h1 class="svelte-1xmjmrw">Move components<br/><span class="serif svelte-1xmjmrw">across the seam.</span></h1> <p class="lede svelte-1xmjmrw">Everything you need to register views, attach hosts, declare drop targets
      and talk between frames — plus the protocol underneath and the edges to
      watch out for.</p> <nav class="toc svelte-1xmjmrw" aria-label="On this page"><!--[-->`);
		const each_array = ensure_array_like(toc);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let [id, label] = each_array[$$index];
			$$renderer.push(`<a${attr("href", `#${id}`)} class="svelte-1xmjmrw">${escape_html(label)}</a>`);
		}
		$$renderer.push(`<!--]--></nav></section> <section class="doc-section svelte-1xmjmrw" id="install"><h2 class="svelte-1xmjmrw"><span class="num svelte-1xmjmrw">01</span>Install</h2> <p class="svelte-1xmjmrw">Zero runtime dependencies. Peer requirement: <strong class="svelte-1xmjmrw">Svelte 5.29+</strong>, same-origin sibling iframes, and a browser with <code class="svelte-1xmjmrw">BroadcastChannel</code> and <code class="svelte-1xmjmrw">structuredClone</code>.</p> <pre class="svelte-1xmjmrw"><code class="svelte-1xmjmrw">${escape_html(snippets.install)}</code></pre></section> <section class="doc-section svelte-1xmjmrw" id="concepts"><h2 class="svelte-1xmjmrw"><span class="num svelte-1xmjmrw">02</span>Concepts</h2> <div class="concept-grid svelte-1xmjmrw"><article class="concept svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">seam</h3> <p class="svelte-1xmjmrw">A channel name shared by the frames that participate in one transfer
          system — e.g. <code class="svelte-1xmjmrw">'desk'</code>. Every frame on the same seam hears
          the same messages.</p></article> <article class="concept svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">id</h3> <p class="svelte-1xmjmrw">The instance identifier inside a seam — e.g. <code class="svelte-1xmjmrw">'notes'</code>. Together <code class="svelte-1xmjmrw">seam + id</code> name exactly one
          transferable component.</p></article> <article class="concept svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">view</h3> <p class="svelte-1xmjmrw">The local registration of <em>how</em> a component mounts: the Svelte component
          plus a function mapping the state snapshot to its props. Registered per
          frame, never serialized.</p></article> <article class="concept svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">snapshot</h3> <p class="svelte-1xmjmrw">A <code class="svelte-1xmjmrw">structuredClone</code> of your reactive state, sent over the wire
          at transfer time. The receiving frame rebuilds props from it — the DOM
          itself never crosses.</p></article> <article class="concept svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">present</h3> <p class="svelte-1xmjmrw">Which frame owns the component right now. Exactly one frame starts
          with <code class="svelte-1xmjmrw">present: true</code>; the others render an empty host and
          wait.</p></article> <article class="concept svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">portal</h3> <p class="svelte-1xmjmrw">Once transferred, the component lives in a portal mounted at the
          receiver's pointer position — it keeps following the gesture and can
          land in the host slot, free-float, or inside a <code class="svelte-1xmjmrw">portalTarget</code> zone.</p></article></div></section> <section class="doc-section svelte-1xmjmrw" id="quickstart"><h2 class="svelte-1xmjmrw"><span class="num svelte-1xmjmrw">03</span>Quickstart</h2> <p class="svelte-1xmjmrw">Use this Svelte component in both frames. Set <code class="svelte-1xmjmrw">present</code> to true
      in the owning frame and false in the receiving frame; the view and props mapper
      are registered locally in each.</p> <pre class="svelte-1xmjmrw"><code class="svelte-1xmjmrw">${escape_html(snippets.quickstart)}</code></pre> <p class="svelte-1xmjmrw">The frame with <code class="svelte-1xmjmrw">present: true</code> renders the component inside the
      host; the other renders an empty host until a transfer lands. Mark the
      drag area with <code class="svelte-1xmjmrw">data-portal-handle</code> — without it the whole host
      is the handle.</p></section> <section class="doc-section svelte-1xmjmrw" id="api"><h2 class="svelte-1xmjmrw"><span class="num svelte-1xmjmrw">04</span>API reference</h2> <p class="svelte-1xmjmrw">Full API documentation has been moved to its own page.</p> <a class="btn svelte-1xmjmrw"${attr("href", `${resolve("/api")}/`)}>View complete API →</a></section> <section class="doc-section svelte-1xmjmrw" id="protocol"><h2 class="svelte-1xmjmrw"><span class="num svelte-1xmjmrw">05</span>Transfer protocol</h2> <ol class="steps svelte-1xmjmrw"><li><strong class="svelte-1xmjmrw">pointerdown</strong> on the handle starts a gesture: the card is
        lifted, pointer-captured, and follows the cursor inside its frame.</li> <li><strong class="svelte-1xmjmrw">Boundary cross</strong> — the pointer leaves the frame. The
        source sends <code class="svelte-1xmjmrw">transfer</code> with the gesture id, position, offset,
        card size and a state snapshot.</li> <li><strong class="svelte-1xmjmrw">accept</strong> — the receiver checks the point is inside its
        frame, the view is registered and the frame is free; it mounts the
        portal and replies <code class="svelte-1xmjmrw">accepted</code>. Source hides its copy behind a
        ghost placeholder.</li> <li><strong class="svelte-1xmjmrw">track</strong> — source streams <code class="svelte-1xmjmrw">move</code> messages;
        receiver repositions the card. Dragging back over the source sends <code class="svelte-1xmjmrw">vacate</code>/<code class="svelte-1xmjmrw">return</code> and the state snapshot comes home.</li> <li><strong class="svelte-1xmjmrw">finish</strong> — on release the receiver places the card: host
        slot (<code class="svelte-1xmjmrw">slot</code>), free position (<code class="svelte-1xmjmrw">drop</code>) or inside a
        hovered <code class="svelte-1xmjmrw">portalTarget</code> zone — then plays a ~220 ms clone-flight
        animation.</li></ol> <p class="muted svelte-1xmjmrw">Messages travel over <code class="svelte-1xmjmrw">BroadcastChannel('portal:&lt;seam>')</code>.
      The bus uses a separate channel (<code class="svelte-1xmjmrw">portal-bus:&lt;seam></code>).
      Everything is best-effort: no delivery guarantees, no history.</p></section> <section class="doc-section svelte-1xmjmrw" id="styling"><h2 class="svelte-1xmjmrw"><span class="num svelte-1xmjmrw">06</span>Styling hooks</h2> <ul class="hooks svelte-1xmjmrw"><li><code class="svelte-1xmjmrw">data-portal-handle</code> — mark the element that starts the gesture.</li> <li><code class="svelte-1xmjmrw">data-portal-hover</code> — set on an accepted <code class="svelte-1xmjmrw">portalTarget</code> while hovering.</li> <li><code class="svelte-1xmjmrw">data-portal-hover-rejected</code> — set when <code class="svelte-1xmjmrw">accept(state)</code> returns false.</li></ul> <p class="svelte-1xmjmrw">During a cross-frame transfer the source keeps a semi-transparent <strong class="svelte-1xmjmrw">ghost</strong> of the card in its original slot (<code class="svelte-1xmjmrw">opacity ≈ 0.35</code>, non-interactive) so the layout doesn't collapse. If you want a
      different look, override it in your own styles — the ghost is the host
      element itself while transferred.</p></section> <section class="doc-section svelte-1xmjmrw" id="recipes"><h2 class="svelte-1xmjmrw"><span class="num svelte-1xmjmrw">07</span>Recipes</h2> <div class="recipes svelte-1xmjmrw"><article class="recipe svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">Validated drop zones</h3> <p class="svelte-1xmjmrw">Combine <code class="svelte-1xmjmrw">id</code> filtering and <code class="svelte-1xmjmrw">accept(state)</code> to
          build inboxes that only take certain payloads — e.g. reject when <code class="svelte-1xmjmrw">state.count >= 5</code>. Rejected zones get <code class="svelte-1xmjmrw">data-portal-hover-rejected</code> so you can style the "no".</p></article> <article class="recipe svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">Sync UI state across frames</h3> <p class="svelte-1xmjmrw">Theme, locale, density — anything that isn't the component itself —
          goes through <code class="svelte-1xmjmrw">portalChannel</code>. The landing page syncs dark
          mode to both demo frames this way.</p></article> <article class="recipe svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">Slot vs. free placement</h3> <p class="svelte-1xmjmrw"><code class="svelte-1xmjmrw">placement: 'slot'</code> (default) makes the receiver snap the
          card into its host's layout position on release. <code class="svelte-1xmjmrw">'drop'</code> leaves it floating where you let go, clamped to the frame boundaries —
          useful for canvas-like frames.</p></article> <article class="recipe svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">Ping-pong ownership</h3> <p class="svelte-1xmjmrw">Drag back over the source mid-gesture and the component returns with a
          fresh snapshot — no drop required. Ownership flips freely until the
          gesture ends.</p></article> <article class="recipe svelte-1xmjmrw"><h3 class="svelte-1xmjmrw">Observability dashboard</h3> <p class="svelte-1xmjmrw">Combine <code class="svelte-1xmjmrw">portalStats</code> (bus traffic + peers), <code class="svelte-1xmjmrw">getTransferStats</code> (auto-timed transfers) and <code class="svelte-1xmjmrw">portalDebug</code> (dev logging) to build a live panel showing seam
          health — the demo frames do exactly this.</p></article></div></section> <section class="doc-section svelte-1xmjmrw" id="limits"><h2 class="svelte-1xmjmrw"><span class="num svelte-1xmjmrw">08</span>Limitations</h2> <ul class="limits svelte-1xmjmrw"><li>Same-origin sibling iframes on one page only — no tabs, no <code class="svelte-1xmjmrw">window.open</code>, no cross-origin.</li> <li>Transfers bounce between exactly two frames: owner and frame under the
        pointer. For a third frame, drop first, then pick up again.</li> <li><code class="svelte-1xmjmrw">portalTarget</code> zones apply in the receiving frame during a transfer
        — dragging onto a target in the frame that already owns the component mounts
        it locally instead.</li> <li>State must survive <code class="svelte-1xmjmrw">structuredClone</code>: plain objects and
        arrays and supported built-ins are fine. Functions and DOM nodes cannot
        be cloned; custom class instances lose their prototype and methods.</li> <li>Component-internal state not covered by your snapshot resets on transfer
        — keep dynamic state in the passed state.</li> <li>Pointer-driven only (desktop mouse). Touch and pen gestures are
        untested.</li> <li>Pre-release: API may still change before 1.0.</li></ul></section></main> `);
		SiteFooter($$renderer, {});
		$$renderer.push(`<!---->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map