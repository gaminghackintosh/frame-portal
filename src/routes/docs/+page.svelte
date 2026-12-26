<script lang="ts">
  import { asset, resolve } from "$app/paths";
  import SeoHead from "../_components/SeoHead.svelte";
  import SiteFooter from "../_components/SiteFooter.svelte";

  const logoUrl = asset("web-app-manifest-192x192.png");
  const snippets: Record<string, string> = {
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
  ${"</scr" + "ipt>"}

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
  .inbox {
    &[data-portal-hover] {
      outline: 2px solid var(--accent);
    }

    &[data-portal-hover-rejected] {
      outline: 2px solid var(--reject);
    }
  }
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
console.log('Max:', stats?.max, 'ms');`,
  };

  let theme = $state<"light" | "dark">("light");

  $effect(() => {
    theme =
      (document.documentElement.dataset.theme as "light" | "dark") ?? "light";
  });

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    theme = next;
    document.documentElement.dataset.theme = next;
    localStorage.setItem("frame-portal-theme", next);
  }

  const toc = [
    ["install", "Install"],
    ["concepts", "Concepts"],
    ["quickstart", "Quickstart"],
    ["api", "API reference"],
    ["protocol", "Transfer protocol"],
    ["styling", "Styling hooks"],
    ["recipes", "Recipes"],
    ["limits", "Limitations"],
  ] as const;
</script>

<SeoHead
  title="Documentation — frame-portal"
  description="Learn how to transfer Svelte 5 components across same-origin iframes with portal(), registered views, drop targets and event channels."
/>

<main class="docs">
  <header class="topbar">
    <a class="wordmark" href={resolve("/")}>
      <img src={logoUrl} alt="" width="28" height="28" />
      <span>frame-portal</span>
    </a>
    <nav class="topnav" aria-label="Primary">
      <a href={resolve("/#demo")}>Demo</a>
      <a href={`${resolve("/docs")}/`} class="active">Docs</a>
    </nav>
    <button class="theme-toggle" onclick={toggleTheme}>
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  </header>

  <section class="doc-head">
    <p class="kicker">Documentation</p>
    <h1>Move components<br /><span class="serif">across the seam.</span></h1>
    <p class="lede">
      Everything you need to register views, attach hosts, declare drop targets
      and talk between frames — plus the protocol underneath and the edges to
      watch out for.
    </p>
    <nav class="toc" aria-label="On this page">
      {#each toc as [id, label]}
        <a href={`#${id}`}>{label}</a>
      {/each}
    </nav>
  </section>

  <section class="doc-section" id="install">
    <h2><span class="num">01</span>Install</h2>
    <p>
      Zero runtime dependencies. Peer requirement: <strong>
        Svelte 5.29+
      </strong>, same-origin sibling iframes, and a browser with
      <code>BroadcastChannel</code> and <code>structuredClone</code>.
    </p>
    <pre><code>{snippets.install}</code></pre>
  </section>

  <section class="doc-section" id="concepts">
    <h2><span class="num">02</span>Concepts</h2>
    <div class="concept-grid">
      <article class="concept">
        <h3>seam</h3>
        <p>
          A channel name shared by the frames that participate in one transfer
          system — e.g. <code>'desk'</code>. Every frame on the same seam hears
          the same messages.
        </p>
      </article>
      <article class="concept">
        <h3>id</h3>
        <p>
          The instance identifier inside a seam — e.g.
          <code>'notes'</code>. Together <code>seam + id</code> name exactly one
          transferable component.
        </p>
      </article>
      <article class="concept">
        <h3>view</h3>
        <p>
          The local registration of <em>how</em> a component mounts: the Svelte component
          plus a function mapping the state snapshot to its props. Registered per
          frame, never serialized.
        </p>
      </article>
      <article class="concept">
        <h3>snapshot</h3>
        <p>
          A <code>structuredClone</code> of your reactive state, sent over the wire
          at transfer time. The receiving frame rebuilds props from it — the DOM
          itself never crosses.
        </p>
      </article>
      <article class="concept">
        <h3>present</h3>
        <p>
          Which frame owns the component right now. Exactly one frame starts
          with <code>present: true</code>; the others render an empty host and
          wait.
        </p>
      </article>
      <article class="concept">
        <h3>portal</h3>
        <p>
          Once transferred, the component lives in a portal mounted at the
          receiver's pointer position — it keeps following the gesture and can
          land in the host slot, free-float, or inside a
          <code>portalTarget</code> zone.
        </p>
      </article>
    </div>
  </section>

  <section class="doc-section" id="quickstart">
    <h2><span class="num">03</span>Quickstart</h2>
    <p>
      Use this Svelte component in both frames. Set <code>present</code> to true
      in the owning frame and false in the receiving frame; the view and props mapper
      are registered locally in each.
    </p>
    <pre><code>{snippets.quickstart}</code></pre>
    <p>
      The frame with <code>present: true</code> renders the component inside the
      host; the other renders an empty host until a transfer lands. Mark the
      drag area with <code>data-portal-handle</code> — without it the whole host
      is the handle.
    </p>
  </section>

  <section class="doc-section" id="api">
    <h2><span class="num">04</span>API reference</h2>
    <p>Full API documentation has been moved to its own page.</p>
    <a class="btn" href={`${resolve("/api")}/`}>View complete API →</a>
  </section>

  <section class="doc-section" id="protocol">
    <h2><span class="num">05</span>Transfer protocol</h2>
    <ol class="steps">
      <li>
        <strong>pointerdown</strong> on the handle starts a gesture: the card is
        lifted, pointer-captured, and follows the cursor inside its frame.
      </li>
      <li>
        <strong>Boundary cross</strong> — the pointer leaves the frame. The
        source sends <code>transfer</code> with the gesture id, position, offset,
        card size and a state snapshot.
      </li>
      <li>
        <strong>accept</strong> — the receiver checks the point is inside its
        frame, the view is registered and the frame is free; it mounts the
        portal and replies <code>accepted</code>. Source hides its copy behind a
        ghost placeholder.
      </li>
      <li>
        <strong>track</strong> — source streams <code>move</code> messages;
        receiver repositions the card. Dragging back over the source sends
        <code>vacate</code>/<code>return</code> and the state snapshot comes home.
      </li>
      <li>
        <strong>finish</strong> — on release the receiver places the card: host
        slot (<code>slot</code>), free position (<code>drop</code>) or inside a
        hovered <code>portalTarget</code> zone — then plays a ~220&nbsp;ms clone-flight
        animation.
      </li>
    </ol>
    <p class="muted">
      Messages travel over <code>BroadcastChannel('portal:&lt;seam&gt;')</code>.
      The bus uses a separate channel (<code>portal-bus:&lt;seam&gt;</code>).
      Everything is best-effort: no delivery guarantees, no history.
    </p>
  </section>

  <section class="doc-section" id="styling">
    <h2><span class="num">06</span>Styling hooks</h2>
    <ul class="hooks">
      <li>
        <code>data-portal-handle</code> — mark the element that starts the gesture.
      </li>
      <li>
        <code>data-portal-hover</code> — set on an accepted
        <code>portalTarget</code> while hovering.
      </li>
      <li>
        <code>data-portal-hover-rejected</code> — set when
        <code>accept(state)</code> returns false.
      </li>
    </ul>
    <p>
      During a cross-frame transfer the source keeps a semi-transparent
      <strong>ghost</strong> of the card in its original slot (<code>
        opacity ≈ 0.35
      </code>, non-interactive) so the layout doesn't collapse. If you want a
      different look, override it in your own styles — the ghost is the host
      element itself while transferred.
    </p>
  </section>

  <section class="doc-section" id="recipes">
    <h2><span class="num">07</span>Recipes</h2>
    <div class="recipes">
      <article class="recipe">
        <h3>Validated drop zones</h3>
        <p>
          Combine <code>id</code> filtering and <code>accept(state)</code> to
          build inboxes that only take certain payloads — e.g. reject when
          <code>state.count &gt;= 5</code>. Rejected zones get
          <code>data-portal-hover-rejected</code> so you can style the "no".
        </p>
      </article>
      <article class="recipe">
        <h3>Sync UI state across frames</h3>
        <p>
          Theme, locale, density — anything that isn't the component itself —
          goes through <code>portalChannel</code>. The landing page syncs dark
          mode to both demo frames this way.
        </p>
      </article>
      <article class="recipe">
        <h3>Slot vs. free placement</h3>
        <p>
          <code>placement: 'slot'</code> (default) makes the receiver snap the
          card into its host's layout position on release. <code>'drop'</code>
          leaves it floating where you let go, clamped to the frame boundaries —
          useful for canvas-like frames.
        </p>
      </article>
      <article class="recipe">
        <h3>Ping-pong ownership</h3>
        <p>
          Drag back over the source mid-gesture and the component returns with a
          fresh snapshot — no drop required. Ownership flips freely until the
          gesture ends.
        </p>
      </article>
      <article class="recipe">
        <h3>Observability dashboard</h3>
        <p>
          Combine <code>portalStats</code> (bus traffic + peers),
          <code>getTransferStats</code> (auto-timed transfers) and
          <code>portalDebug</code> (dev logging) to build a live panel showing seam
          health — the demo frames do exactly this.
        </p>
      </article>
    </div>
  </section>

  <section class="doc-section" id="limits">
    <h2><span class="num">08</span>Limitations</h2>
    <ul class="limits">
      <li>
        Same-origin sibling iframes on one page only — no tabs, no <code>
          window.open
        </code>, no cross-origin.
      </li>
      <li>
        Transfers bounce between exactly two frames: owner and frame under the
        pointer. For a third frame, drop first, then pick up again.
      </li>
      <li>
        <code>portalTarget</code> zones apply in the receiving frame during a transfer
        — dragging onto a target in the frame that already owns the component mounts
        it locally instead.
      </li>
      <li>
        State must survive <code>structuredClone</code>: plain objects and
        arrays and supported built-ins are fine. Functions and DOM nodes cannot
        be cloned; custom class instances lose their prototype and methods.
      </li>
      <li>
        Component-internal state not covered by your snapshot resets on transfer
        — keep dynamic state in the passed state.
      </li>
      <li>
        Pointer-driven only (desktop mouse). Touch and pen gestures are
        untested.
      </li>
      <li>Pre-release: API may still change before 1.0.</li>
    </ul>
  </section>
</main>

<SiteFooter />

<style>
  .docs {
    max-width: 880px;
    margin: 0 auto;
    padding: 40px;
  }

  .topbar {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-bottom: 48px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--line);

    .wordmark {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--ink);
      font-size: 1.15rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      text-decoration: none;

      img {
        display: block;
        border-radius: 6px;
      }
    }

    .topnav {
      display: flex;
      gap: 18px;

      a {
        color: var(--muted);
        font-size: 0.9rem;
        font-weight: 600;
        text-decoration: none;

        &:hover,
        &.active {
          color: var(--accent-ink);
        }
      }
    }

    .theme-toggle {
      margin-left: auto;
      padding: 6px 12px;
      border: 1px solid var(--line);
      border-radius: 4px;
      background: var(--panel);
      color: var(--muted);
      cursor: pointer;
      font: inherit;
      font-size: 0.8rem;
      font-weight: 600;

      &:hover {
        border-color: var(--accent-line);
        color: var(--accent-ink);
      }
    }
  }

  .doc-head {
    margin-bottom: 56px;

    .kicker {
      margin: 0 0 14px;
      color: var(--accent);
      font-family: var(--font-mono);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    h1 {
      margin: 0 0 18px;
      font-size: clamp(1.9rem, 4vw, 2.8rem);
      font-weight: 800;
      letter-spacing: -0.03em;
      line-height: 1.05;

      .serif {
        font-family: var(--font-serif);
        font-style: italic;
        font-weight: 400;
        letter-spacing: -0.01em;
        color: var(--accent-ink);
      }
    }

    .lede {
      max-width: 56ch;
      margin: 0 0 28px;
      color: var(--muted);
      font-size: 1.05rem;
      line-height: 1.65;
    }

    .toc {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;

      a {
        padding: 6px 13px;
        border: 1px solid var(--line);
        border-radius: 4px;
        background: var(--panel);
        color: var(--muted);
        font-size: 0.82rem;
        font-weight: 600;
        text-decoration: none;

        &:hover {
          border-color: var(--accent-line);
          color: var(--accent-ink);
        }
      }
    }
  }

  .doc-section {
    margin-bottom: 64px;
    scroll-margin-top: 24px;

    h2 {
      display: flex;
      align-items: baseline;
      gap: 14px;
      margin: 0 0 20px;
      font-size: 1.45rem;
      font-weight: 750;
      letter-spacing: -0.02em;

      .num {
        font-family: var(--font-mono);
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--accent-ink);
      }
    }

    p {
      max-width: 68ch;
      color: var(--muted);
      line-height: 1.7;
    }

    strong {
      color: var(--ink);
    }
  }

  .muted {
    color: var(--faint);
    font-size: 0.92rem;
  }

  code {
    padding: 2px 6px;
    border-radius: 6px;
    background: var(--accent-soft);
    color: var(--code-ink);
    font-family: var(--font-mono);
    font-size: 0.86em;
  }

  pre {
    margin: 18px 0 8px;
    padding: 18px 20px;
    overflow-x: auto;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel);
    box-shadow: var(--card-shadow);

    code {
      padding: 0;
      background: none;
      color: var(--ink);
      font-family: var(--font-mono);
      font-size: 0.84rem;
      line-height: 1.7;
      white-space: pre;
    }
  }

  .concept-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 14px;
    margin-top: 8px;
  }

  .concept {
    padding: 18px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel);
    box-shadow: var(--card-shadow);

    h3 {
      margin: 0 0 8px;
      font-family: var(--font-mono);
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--accent-ink);
    }

    p {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.6;
    }
  }

  .steps {
    margin: 8px 0;
    padding-left: 22px;
    color: var(--muted);
    line-height: 1.75;

    strong {
      color: var(--ink);
    }

    code {
      font-size: 0.82em;
    }
  }

  .hooks {
    margin: 8px 0;
    padding-left: 22px;
    color: var(--muted);
    line-height: 2;

    code {
      font-size: 0.82em;
    }
  }

  .limits {
    margin: 8px 0;
    padding-left: 22px;
    color: var(--muted);
    line-height: 1.9;
  }

  .recipes {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 14px;
    margin-top: 8px;
  }

  .recipe {
    padding: 18px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel);
    box-shadow: var(--card-shadow);

    h3 {
      margin: 0 0 8px;
      font-size: 0.98rem;
      font-weight: 700;
    }

    p {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.6;
    }

    code {
      font-size: 0.82em;
    }
  }

  .btn {
    display: inline-block;
    padding: 10px 20px;
    border-radius: 4px;
    font-size: 0.9rem;
    font-weight: 600;
    text-decoration: none;
    border: 1px solid var(--line);
    background: var(--panel);
    color: var(--ink);

    &:hover {
      border-color: var(--accent-line);
      color: var(--accent-ink);
    }
  }

  @media (max-width: 640px) {
    .docs {
      padding: 28px 18px 64px;
    }

    .topbar {
      margin-bottom: 44px;
    }
  }
</style>
