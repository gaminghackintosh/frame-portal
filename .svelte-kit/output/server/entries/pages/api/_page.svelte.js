import { mt as resolve, pt as asset } from "../../../chunks/internal.js";
import { c as escape_html, r as ensure_array_like, s as attr } from "../../../chunks/server2.js";
import "../../../chunks/paths.js";
import { t as SeoHead } from "../../../chunks/SeoHead.js";
import { t as SiteFooter } from "../../../chunks/SiteFooter.js";
// src/routes/api/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const logoUrl = asset("web-app-manifest-192x192.png");
		const snippets = {
			install: `npm install frame-portal`,
			register: `<script lang="ts">
import { portal, registerPortalView } from 'frame-portal';
import Notes, { type NoteState } from './Notes.svelte';

type NoteProps = {
  note: NoteState;
  update: (change: (note: NoteState) => void) => void;
};

const isSource = true; // Set to false in the receiving iframe.
let note = $state<NoteState>({ title: 'Notes', text: '', count: 0 });

registerPortalView<NoteState, NoteProps>(
  { seam: 'desk', id: 'notes' },
  Notes,
  (state) => ({
    note: state,
    update: (change) => change(state),
  }),
);
<\/script>`,
			attach: `<div
  {@attach portal({
    seam: 'desk',
    id: 'notes',
    state: note,
    present: isSource,
    handle: '[data-portal-handle]',
    placement: 'slot',
  })}
>
  {#if isSource}
    <Notes note={note} update={(c) => c(note)} />
  {/if}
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

// Bus statistics
const stats = portalStats('desk');
console.log('Sent:', stats.sent, 'Received:', stats.received, 'Peers:', stats.peers.size);`,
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
console.log('Max:', stats?.max, 'ms');`,
			debug: `import { portalDebug } from 'frame-portal';

// Log tagged transfer events
portalDebug('desk', 'notes', 'received', state);
portalDebug('desk', 'notes', 'finished', { placed: true });`
		};
		const toc = [
			["install", "Install"],
			["register", "registerPortalView"],
			["portal", "portal()"],
			["target", "portalTarget()"],
			["channel", "portalChannel()"],
			["helpers", "Helpers"],
			["animations", "Animations"],
			["validation", "Validation"],
			["performance", "Performance"],
			["debug", "Debug"]
		];
		SeoHead($$renderer, {
			title: "API reference — frame-portal",
			description: "Reference for the frame-portal Svelte 5 API: portal(), portalTarget(), portalChannel(), registered views, callbacks and helpers."
		});
		$$renderer.push(`<!----> <main class="api svelte-ztmkmn"><header class="topbar svelte-ztmkmn"><a class="wordmark svelte-ztmkmn"${attr("href", resolve("/"))}><img${attr("src", logoUrl)} alt="" width="28" height="28" class="svelte-ztmkmn"/> <span>frame-portal</span></a> <nav class="topnav svelte-ztmkmn" aria-label="Primary"><a${attr("href", resolve("/#demo"))} class="svelte-ztmkmn">Demo</a> <a${attr("href", `${resolve("/docs")}/`)} class="svelte-ztmkmn">Docs</a> <a${attr("href", `${resolve("/api")}/`)} class="active svelte-ztmkmn">API</a> <a${attr("href", `${resolve("/playground")}/`)} class="svelte-ztmkmn">Playground</a></nav> <button class="theme-toggle svelte-ztmkmn">${escape_html("Light")}</button></header> <section class="doc-head svelte-ztmkmn"><p class="kicker svelte-ztmkmn">API Reference</p> <h1 class="svelte-ztmkmn">Complete API</h1> <p class="lede svelte-ztmkmn">Every function, option and type in frame-portal — from core transfer to
      observability helpers.</p> <nav class="toc svelte-ztmkmn" aria-label="On this page"><!--[-->`);
		const each_array = ensure_array_like(toc);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let [id, label] = each_array[$$index];
			$$renderer.push(`<a${attr("href", `#${id}`)} class="svelte-ztmkmn">${escape_html(label)}</a>`);
		}
		$$renderer.push(`<!--]--></nav></section> <section class="doc-section svelte-ztmkmn" id="install"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">01</span>Install</h2> <p class="svelte-ztmkmn">Zero runtime dependencies. Peer requirement: <strong>Svelte 5.29+</strong>, same-origin sibling iframes, and a browser with <code class="svelte-ztmkmn">BroadcastChannel</code> and <code class="svelte-ztmkmn">structuredClone</code>.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn">${escape_html(snippets.install)}</code></pre></section> <section class="doc-section svelte-ztmkmn" id="register"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">02</span>registerPortalView</h2> <p class="svelte-ztmkmn">Register what a receiving frame mounts for a <code class="svelte-ztmkmn">seam + id</code> pair.
      Run this script in every participating frame <em>before</em> transfers;
      set <code class="svelte-ztmkmn">isSource</code> to false in the receiving frame. <code class="svelte-ztmkmn">props</code> maps the snapshot to component props. Returns an unregister function.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn">${escape_html(snippets.register)}</code></pre></section> <section class="doc-section svelte-ztmkmn" id="portal"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">03</span>portal(options)</h2> <p class="svelte-ztmkmn">Attach this host after the script above — used via <code class="svelte-ztmkmn">{@attach ...}</code>.</p> <table class="svelte-ztmkmn"><thead><tr><th class="svelte-ztmkmn">Option</th><th class="svelte-ztmkmn">Type</th><th class="svelte-ztmkmn">Default</th><th class="svelte-ztmkmn">Description</th></tr></thead><tbody><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">seam</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">string</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Channel name shared by the frames.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">id</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">string</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Registered view and component instance ID.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">state</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">State</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Reactive state to snapshot and hand over.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">present</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">boolean</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">true</code></td><td class="svelte-ztmkmn">Whether this frame initially owns the component.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">disabled</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">boolean</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">false</code></td><td class="svelte-ztmkmn">Prevent starting a gesture from this frame.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">handle</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">string</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">[data-portal-handle]</code></td><td class="svelte-ztmkmn">CSS selector for the drag handle.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">placement</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">'slot' | 'drop'</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">'slot'</code></td><td class="svelte-ztmkmn">On release: return to the host's layout slot, or stay where
            released.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onTransfer</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">({ state, gesture }) => void</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Source: receiver accepted the component.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onReceive</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">({ state, gesture }) => void</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Receiver: mounted the registered view.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onReturn</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">({ state, gesture }) => void</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Original frame: component returned mid-gesture.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onFinish</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">({ state, gesture, placed }) => void</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Transfer attempt ended; <code class="svelte-ztmkmn">placed</code> = receiver accepted.</td></tr></tbody></table> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn">${escape_html(snippets.attach)}</code></pre></section> <section class="doc-section svelte-ztmkmn" id="target"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">04</span>portalTarget(options)</h2> <p class="svelte-ztmkmn">Mark any element as a drop zone on a seam. While a compatible component is
      dragged over it, the element receives <code class="svelte-ztmkmn">data-portal-hover</code> (accepted) or <code class="svelte-ztmkmn">data-portal-hover-rejected</code> (rejected). On drop,
      the component mounts <strong>inside</strong> the target and can be dragged
      back out later.</p> <table class="svelte-ztmkmn"><thead><tr><th class="svelte-ztmkmn">Option</th><th class="svelte-ztmkmn">Type</th><th class="svelte-ztmkmn">Description</th></tr></thead><tbody><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">seam</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">string</code></td><td class="svelte-ztmkmn">Channel name shared by the frames.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">id</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">string</code></td><td class="svelte-ztmkmn">Optional — restrict to one view id. Omit to accept any view on the
            seam.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">accept</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">(state) => boolean</code></td><td class="svelte-ztmkmn">Return <code class="svelte-ztmkmn">false</code> to reject the hovered component.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onHover</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">(hovering, accepted, state) => void</code></td><td class="svelte-ztmkmn">Called when the component enters/leaves the target.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onDrop</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">(state) => void</code></td><td class="svelte-ztmkmn">Called after the component lands inside the target.</td></tr></tbody></table> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn">${escape_html(snippets.target)}</code></pre></section> <section class="doc-section svelte-ztmkmn" id="channel"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">05</span>portalChannel(seam)</h2> <p class="svelte-ztmkmn">A pub/sub bus shared by every frame on the seam — for your own events (<code class="svelte-ztmkmn">note:edited</code>, presence, theme sync). Data must be <code class="svelte-ztmkmn">structuredClone</code>-compatible. <code class="svelte-ztmkmn">"*"</code> receives every
      event; each <code class="svelte-ztmkmn">on()</code> returns an unsubscribe.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn">${escape_html(snippets.channel)}</code></pre></section> <section class="doc-section svelte-ztmkmn" id="helpers"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">06</span>Helpers</h2> <p class="svelte-ztmkmn">Inspect local portal state from anywhere — UI badges, guards, analytics.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn">${escape_html(snippets.helpers)}</code></pre></section> <section class="doc-section svelte-ztmkmn" id="animations"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">07</span>Animations</h2> <p class="svelte-ztmkmn">Web Animations helpers for enter/exit effects around transfers. All take
      an element, a target value and <code class="svelte-ztmkmn">{ duration, easing }</code> options, and return the <code class="svelte-ztmkmn">Animation</code> so you can await or cancel it.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn">${escape_html(snippets.animations)}</code></pre></section> <section class="doc-section svelte-ztmkmn" id="validation"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">08</span>Validation</h2> <p class="svelte-ztmkmn">Pre-flight check against the local record: reports whether a gesture could
      start right now, with a human-readable <code class="svelte-ztmkmn">reason</code> when it can't (no
      host attached, already dragging, not present, disabled).</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn">${escape_html(snippets.validation)}</code></pre></section> <section class="doc-section svelte-ztmkmn" id="performance"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">09</span>Performance</h2> <p class="svelte-ztmkmn">Cross-frame transfers are timed automatically and reported by <code class="svelte-ztmkmn">getTransferStats</code> as <code class="svelte-ztmkmn">{ average, min, max, count }</code>. You can also record
      custom durations with <code class="svelte-ztmkmn">recordTransferTime</code> and wipe them with <code class="svelte-ztmkmn">clearTransferStats</code>.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn">${escape_html(snippets.performance)}</code></pre></section> <section class="doc-section svelte-ztmkmn" id="debug"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">10</span>Debug</h2> <p class="svelte-ztmkmn"><code class="svelte-ztmkmn">portalDebug</code> logs tagged events to the console, so transfer lifecycles
      are traceable end to end.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn">${escape_html(snippets.debug)}</code></pre></section></main> `);
		SiteFooter($$renderer, {});
		$$renderer.push(`<!---->`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map