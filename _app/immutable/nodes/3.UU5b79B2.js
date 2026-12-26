import{$ as e,A as t,B as n,D as r,G as i,H as a,K as o,L as s,M as c,Q as l,R as ee,S as u,T as d,U as f,V as te,X as ne,Y as re,g as ie,h as ae,it as oe,j as p,q as se,s as m}from"../chunks/DzYVk-gV.js";import{a as ce,o as h}from"../chunks/YLgf80DN.js";import"../chunks/ChfjFbdD.js";import{t as le}from"../chunks/r2Os97pN.js";import{t as ue}from"../chunks/C3Tfwbuf.js";var de=r(`<a class="svelte-ztmkmn"> </a>`),et=r(`<!> <main class="api svelte-ztmkmn"><header class="topbar svelte-ztmkmn"><a class="wordmark svelte-ztmkmn"><img alt="" width="28" height="28" class="svelte-ztmkmn"/> <span>frame-portal</span></a> <nav class="topnav svelte-ztmkmn" aria-label="Primary"><a class="svelte-ztmkmn">Demo</a> <a class="svelte-ztmkmn">Docs</a> <a class="active svelte-ztmkmn">API</a> <a class="svelte-ztmkmn">Playground</a></nav> <button class="theme-toggle svelte-ztmkmn"> </button></header> <section class="doc-head svelte-ztmkmn"><p class="kicker svelte-ztmkmn">API Reference</p> <h1 class="svelte-ztmkmn">Complete API</h1> <p class="lede svelte-ztmkmn">Every function, option and type in frame-portal — from core transfer to
      observability helpers.</p> <nav class="toc svelte-ztmkmn" aria-label="On this page"></nav></section> <section class="doc-section svelte-ztmkmn" id="install"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">01</span>Install</h2> <p class="svelte-ztmkmn">Zero runtime dependencies. Peer requirement: <strong>Svelte 5.29+</strong>, same-origin sibling iframes, and a browser with <code class="svelte-ztmkmn">BroadcastChannel</code> and <code class="svelte-ztmkmn">structuredClone</code>.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn"> </code></pre></section> <section class="doc-section svelte-ztmkmn" id="register"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">02</span>registerPortalView</h2> <p class="svelte-ztmkmn">Register what a receiving frame mounts for a <code class="svelte-ztmkmn">seam + id</code> pair.
      Run this script in every participating frame <em>before</em> transfers;
      set <code class="svelte-ztmkmn">isSource</code> to false in the receiving frame. <code class="svelte-ztmkmn">props</code> maps the snapshot to component props. Returns an unregister function.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn"> </code></pre></section> <section class="doc-section svelte-ztmkmn" id="portal"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">03</span>portal(options)</h2> <p class="svelte-ztmkmn">Attach this host after the script above — used via <code class="svelte-ztmkmn">&#123;@attach ...&#125;</code>.</p> <table class="svelte-ztmkmn"><thead><tr><th class="svelte-ztmkmn">Option</th><th class="svelte-ztmkmn">Type</th><th class="svelte-ztmkmn">Default</th><th class="svelte-ztmkmn">Description</th></tr></thead><tbody><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">seam</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">string</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Channel name shared by the frames.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">id</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">string</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Registered view and component instance ID.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">state</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">State</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Reactive state to snapshot and hand over.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">present</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">boolean</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">true</code></td><td class="svelte-ztmkmn">Whether this frame initially owns the component.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">disabled</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">boolean</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">false</code></td><td class="svelte-ztmkmn">Prevent starting a gesture from this frame.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">handle</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">string</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">[data-portal-handle]</code></td><td class="svelte-ztmkmn">CSS selector for the drag handle.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">placement</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">'slot' | 'drop'</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">'slot'</code></td><td class="svelte-ztmkmn">On release: return to the host's layout slot, or stay where
            released.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onTransfer</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">(&#123; state, gesture &#125;) =&gt; void</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Source: receiver accepted the component.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onReceive</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">(&#123; state, gesture &#125;) =&gt; void</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Receiver: mounted the registered view.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onReturn</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">(&#123; state, gesture &#125;) =&gt; void</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Original frame: component returned mid-gesture.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onFinish</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">(&#123; state, gesture, placed &#125;) =&gt; void</code></td><td class="svelte-ztmkmn">—</td><td class="svelte-ztmkmn">Transfer attempt ended; <code class="svelte-ztmkmn">placed</code> = receiver accepted.</td></tr></tbody></table> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn"> </code></pre></section> <section class="doc-section svelte-ztmkmn" id="target"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">04</span>portalTarget(options)</h2> <p class="svelte-ztmkmn">Mark any element as a drop zone on a seam. While a compatible component is
      dragged over it, the element receives <code class="svelte-ztmkmn">data-portal-hover</code> (accepted) or <code class="svelte-ztmkmn">data-portal-hover-rejected</code> (rejected). On drop,
      the component mounts <strong>inside</strong> the target and can be dragged
      back out later.</p> <table class="svelte-ztmkmn"><thead><tr><th class="svelte-ztmkmn">Option</th><th class="svelte-ztmkmn">Type</th><th class="svelte-ztmkmn">Description</th></tr></thead><tbody><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">seam</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">string</code></td><td class="svelte-ztmkmn">Channel name shared by the frames.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">id</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">string</code></td><td class="svelte-ztmkmn">Optional — restrict to one view id. Omit to accept any view on the
            seam.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">accept</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">(state) =&gt; boolean</code></td><td class="svelte-ztmkmn">Return <code class="svelte-ztmkmn">false</code> to reject the hovered component.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onHover</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">(hovering, accepted, state) =&gt; void</code></td><td class="svelte-ztmkmn">Called when the component enters/leaves the target.</td></tr><tr><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">onDrop</code></td><td class="svelte-ztmkmn"><code class="svelte-ztmkmn">(state) =&gt; void</code></td><td class="svelte-ztmkmn">Called after the component lands inside the target.</td></tr></tbody></table> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn"> </code></pre></section> <section class="doc-section svelte-ztmkmn" id="channel"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">05</span>portalChannel(seam)</h2> <p class="svelte-ztmkmn">A pub/sub bus shared by every frame on the seam — for your own events (<code class="svelte-ztmkmn">note:edited</code>, presence, theme sync). Data must be <code class="svelte-ztmkmn">structuredClone</code>-compatible. <code class="svelte-ztmkmn">"*"</code> receives every
      event; each <code class="svelte-ztmkmn">on()</code> returns an unsubscribe.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn"> </code></pre></section> <section class="doc-section svelte-ztmkmn" id="helpers"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">06</span>Helpers</h2> <p class="svelte-ztmkmn">Inspect local portal state from anywhere — UI badges, guards, analytics.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn"> </code></pre></section> <section class="doc-section svelte-ztmkmn" id="animations"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">07</span>Animations</h2> <p class="svelte-ztmkmn">Web Animations helpers for enter/exit effects around transfers. All take
      an element, a target value and <code class="svelte-ztmkmn">&#123; duration, easing &#125;</code> options, and return the <code class="svelte-ztmkmn">Animation</code> so you can await or cancel it.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn"> </code></pre></section> <section class="doc-section svelte-ztmkmn" id="validation"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">08</span>Validation</h2> <p class="svelte-ztmkmn">Pre-flight check against the local record: reports whether a gesture could
      start right now, with a human-readable <code class="svelte-ztmkmn">reason</code> when it can't (no
      host attached, already dragging, not present, disabled).</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn"> </code></pre></section> <section class="doc-section svelte-ztmkmn" id="performance"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">09</span>Performance</h2> <p class="svelte-ztmkmn">Cross-frame transfers are timed automatically and reported by <code class="svelte-ztmkmn">getTransferStats</code> as <code class="svelte-ztmkmn">&#123; average, min, max, count &#125;</code>. You can also record
      custom durations with <code class="svelte-ztmkmn">recordTransferTime</code> and wipe them with <code class="svelte-ztmkmn">clearTransferStats</code>.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn"> </code></pre></section> <section class="doc-section svelte-ztmkmn" id="debug"><h2 class="svelte-ztmkmn"><span class="num svelte-ztmkmn">10</span>Debug</h2> <p class="svelte-ztmkmn"><code class="svelte-ztmkmn">portalDebug</code> logs tagged events to the console, so transfer lifecycles
      are traceable end to end.</p> <pre class="svelte-ztmkmn"><code class="svelte-ztmkmn"> </code></pre></section></main> <!>`,1);function g(t,r){ne(r,!0);let g=ce(`web-app-manifest-192x192.png`),_={install:`npm install frame-portal`,register:`<script lang="ts">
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
<\/script>`,attach:`<div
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
</div>`,target:`<div class="inbox" {@attach portalTarget({
  seam: 'desk',
  id: 'notes',
  accept: (state) => (state as { count: number }).count < 5,
  onDrop: (state) => console.log('dropped', state),
})}>
  Drop notes here
</div>

<style>
  .inbox {
    &[data-portal-hover] {
      outline: 2px solid var(--accent);
    }

    &[data-portal-hover-rejected] {
      outline: 2px solid var(--reject);
    }
  }
</style>`,channel:`import { portalChannel } from 'frame-portal';

const bus = portalChannel('desk');
bus.send('note:edited', { id: 'notes' });
bus.on('note:edited', (data, from) => console.log('edited in', from));
bus.on('*', (data, from) => console.log('event from', from, data));`,helpers:`import { portalIsPresent, portalSnapshot, portalStats } from 'frame-portal';

portalIsPresent('desk', 'notes');   // true while this frame owns/mounted it
portalSnapshot<NoteState>('desk', 'notes'); // current local state or undefined

// Bus statistics
const stats = portalStats('desk');
console.log('Sent:', stats.sent, 'Received:', stats.received, 'Peers:', stats.peers.size);`,animations:`import { portalScale, portalFade, portalSlide } from 'frame-portal';

// Animate components during transfer
portalScale(element, 1.1, { duration: 200 });
portalFade(element, 0.5, { duration: 300 });
portalSlide(element, 'right', 20, { duration: 300 });`,validation:`import { validatePortalTransfer } from 'frame-portal';

const result = validatePortalTransfer('desk', 'notes');
if (result.valid) {
  console.log('Transfer can start');
} else {
  console.log('Cannot transfer:', result.reason);
}`,performance:`import { recordTransferTime, getTransferStats } from 'frame-portal';

// Record transfer duration
recordTransferTime('desk', 'notes', 150); // milliseconds

// Get performance stats
const stats = getTransferStats('desk', 'notes');
console.log('Average:', stats?.average, 'ms');
console.log('Min:', stats?.min, 'ms');
console.log('Max:', stats?.max, 'ms');`,debug:`import { portalDebug } from 'frame-portal';

// Log tagged transfer events
portalDebug('desk', 'notes', 'received', state);
portalDebug('desk', 'notes', 'finished', { placed: true });`},v=o(`dark`);ee(()=>{i(v,document.documentElement.dataset.theme??`dark`,!0)});let y=[[`install`,`Install`],[`register`,`registerPortalView`],[`portal`,`portal()`],[`target`,`portalTarget()`],[`channel`,`portalChannel()`],[`helpers`,`Helpers`],[`animations`,`Animations`],[`validation`,`Validation`],[`performance`,`Performance`],[`debug`,`Debug`]];var b=et(),x=te(b);le(x,{title:`API reference — frame-portal`,description:`Reference for the frame-portal Svelte 5 API: portal(), portalTarget(), portalChannel(), registered views, callbacks and helpers.`});var S=f(x,2),C=n(S),w=n(C),tt=n(w);l(2),e(w);var T=f(w,2),E=n(T),D=f(E,2),O=f(D,2),nt=f(O,2);e(T);var k=f(T,2),rt=a(k,!0);e(C);var A=f(C,2),j=f(n(A),6);ae(j,21,()=>y,ie,(e,t)=>{var n=se(()=>oe(c(t),2));let r=()=>c(n)[0],i=()=>c(n)[1];var o=de(),l=a(o,!0);s(()=>{m(o,`href`,`#${r()}`),u(l,i())}),d(e,o)}),e(j),e(A);var M=f(A,2),N=f(n(M),4),it=n(N),at=a(it,!0);e(N),e(M);var P=f(M,2),F=f(n(P),4),I=n(F),ot=a(I,!0);e(F),e(P);var L=f(P,2),R=f(n(L),6),st=n(R),ct=a(st,!0);e(R),e(L);var z=f(L,2),B=f(n(z),6),lt=n(B),ut=a(lt,!0);e(B),e(z);var V=f(z,2),H=f(n(V),4),U=n(H),dt=a(U,!0);e(H),e(V);var W=f(V,2),G=f(n(W),4),en=n(G),tn=a(en,!0);e(G),e(W);var K=f(W,2),q=f(n(K),4),nn=n(q),rn=a(nn,!0);e(q),e(K);var J=f(K,2),Y=f(n(J),4),an=n(Y),on=a(an,!0);e(Y),e(J);var X=f(J,2),Z=f(n(X),4),sn=n(Z),cn=a(sn,!0);e(Z),e(X);var Q=f(X,2),$=f(n(Q),4),ln=n($),un=a(ln,!0);e($),e(Q),e(S);var dn=f(S,2);ue(dn,{}),s((e,t,n,r,i)=>{m(w,`href`,e),m(tt,`src`,g),m(E,`href`,t),m(D,`href`,n),m(O,`href`,r),m(nt,`href`,i),u(rt,c(v)===`dark`?`Light`:`Dark`),u(at,_.install),u(ot,_.register),u(ct,_.attach),u(ut,_.target),u(dt,_.channel),u(tn,_.helpers),u(rn,_.animations),u(on,_.validation),u(cn,_.performance),u(un,_.debug)},[()=>h(`/`),()=>h(`/#demo`),()=>`${h(`/docs`)}/`,()=>`${h(`/api`)}/`,()=>`${h(`/playground`)}/`]),p(`click`,k,function(){let e=c(v)===`dark`?`light`:`dark`;i(v,e,!0),document.documentElement.dataset.theme=e,localStorage.setItem(`frame-portal-theme`,e)}),d(t,b),re()}t([`click`]);export{g as component};