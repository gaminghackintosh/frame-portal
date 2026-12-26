<script lang="ts">
  import { asset, resolve } from "$app/paths";
  import SeoHead from "../_components/SeoHead.svelte";
  import SiteFooter from "../_components/SiteFooter.svelte";

  const logoUrl = asset("web-app-manifest-192x192.png");
  const snippets: Record<string, string> = {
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
${"</scr" + "ipt>"}`,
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
portalDebug('desk', 'notes', 'finished', { placed: true });`,
  };

  let theme = $state<"light" | "dark">("dark");

  $effect(() => {
    theme =
      (document.documentElement.dataset.theme as "light" | "dark") ?? "dark";
  });

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    theme = next;
    document.documentElement.dataset.theme = next;
    localStorage.setItem("frame-portal-theme", next);
  }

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
    ["debug", "Debug"],
  ] as const;
</script>

<SeoHead
  title="API reference — frame-portal"
  description="Reference for the frame-portal Svelte 5 API: portal(), portalTarget(), portalChannel(), registered views, callbacks and helpers."
/>

<main class="api">
  <header class="topbar">
    <a class="wordmark" href={resolve("/")}>
      <img src={logoUrl} alt="" width="28" height="28" />
      <span>frame-portal</span>
    </a>
    <nav class="topnav" aria-label="Primary">
      <a href={resolve("/#demo")}>Demo</a>
      <a href={`${resolve("/docs")}/`}>Docs</a>
      <a href={`${resolve("/api")}/`} class="active">API</a>
      <a href={`${resolve("/playground")}/`}>Playground</a>
    </nav>
    <button class="theme-toggle" onclick={toggleTheme}>
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  </header>

  <section class="doc-head">
    <p class="kicker">API Reference</p>
    <h1>Complete API</h1>
    <p class="lede">
      Every function, option and type in frame-portal — from core transfer to
      observability helpers.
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

  <section class="doc-section" id="register">
    <h2><span class="num">02</span>registerPortalView</h2>
    <p>
      Register what a receiving frame mounts for a <code>seam + id</code> pair.
      Run this script in every participating frame <em>before</em> transfers;
      set <code>isSource</code> to false in the receiving frame.
      <code>props</code>
      maps the snapshot to component props. Returns an unregister function.
    </p>
    <pre><code>{snippets.register}</code></pre>
  </section>

  <section class="doc-section" id="portal">
    <h2><span class="num">03</span>portal(options)</h2>
    <p>
      Attach this host after the script above — used via <code>
        &#123;@attach ...&#125;
      </code>.
    </p>
    <table>
      <thead>
        <tr>
          <th>Option</th><th>Type</th><th>Default</th><th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><code>seam</code></td><td><code>string</code></td><td>—</td><td>
            Channel name shared by the frames.
          </td>
        </tr>
        <tr>
          <td><code>id</code></td><td><code>string</code></td><td>—</td><td>
            Registered view and component instance ID.
          </td>
        </tr>
        <tr>
          <td><code>state</code></td><td><code>State</code></td><td>—</td><td>
            Reactive state to snapshot and hand over.
          </td>
        </tr>
        <tr>
          <td><code>present</code></td><td><code>boolean</code></td><td>
            <code>true</code>
          </td><td>Whether this frame initially owns the component.</td>
        </tr>
        <tr>
          <td><code>disabled</code></td><td><code>boolean</code></td><td>
            <code>false</code>
          </td><td>Prevent starting a gesture from this frame.</td>
        </tr>
        <tr>
          <td><code>handle</code></td><td><code>string</code></td><td>
            <code>[data-portal-handle]</code>
          </td><td>CSS selector for the drag handle.</td>
        </tr>
        <tr>
          <td><code>placement</code></td><td>
            <code>'slot' | 'drop'</code>
          </td><td><code>'slot'</code></td><td>
            On release: return to the host's layout slot, or stay where
            released.
          </td>
        </tr>
        <tr>
          <td><code>onTransfer</code></td><td>
            <code>(&#123; state, gesture &#125;) =&gt; void</code>
          </td><td>—</td><td>Source: receiver accepted the component.</td>
        </tr>
        <tr>
          <td><code>onReceive</code></td><td>
            <code>(&#123; state, gesture &#125;) =&gt; void</code>
          </td><td>—</td><td>Receiver: mounted the registered view.</td>
        </tr>
        <tr>
          <td><code>onReturn</code></td><td>
            <code>(&#123; state, gesture &#125;) =&gt; void</code>
          </td><td>—</td><td>
            Original frame: component returned mid-gesture.
          </td>
        </tr>
        <tr>
          <td><code>onFinish</code></td><td>
            <code>(&#123; state, gesture, placed &#125;) =&gt; void</code>
          </td><td>—</td><td>
            Transfer attempt ended; <code>placed</code> = receiver accepted.
          </td>
        </tr>
      </tbody>
    </table>
    <pre><code>{snippets.attach}</code></pre>
  </section>

  <section class="doc-section" id="target">
    <h2><span class="num">04</span>portalTarget(options)</h2>
    <p>
      Mark any element as a drop zone on a seam. While a compatible component is
      dragged over it, the element receives <code>data-portal-hover</code>
      (accepted) or <code>data-portal-hover-rejected</code> (rejected). On drop,
      the component mounts <strong>inside</strong> the target and can be dragged
      back out later.
    </p>
    <table>
      <thead>
        <tr><th>Option</th><th>Type</th><th>Description</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><code>seam</code></td><td><code>string</code></td><td>
            Channel name shared by the frames.
          </td>
        </tr>
        <tr>
          <td><code>id</code></td><td><code>string</code></td><td>
            Optional — restrict to one view id. Omit to accept any view on the
            seam.
          </td>
        </tr>
        <tr>
          <td><code>accept</code></td><td>
            <code>(state) =&gt; boolean</code>
          </td><td>
            Return <code>false</code> to reject the hovered component.
          </td>
        </tr>
        <tr>
          <td><code>onHover</code></td><td>
            <code>(hovering, accepted, state) =&gt; void</code>
          </td><td>Called when the component enters/leaves the target.</td>
        </tr>
        <tr>
          <td><code>onDrop</code></td><td>
            <code>(state) =&gt; void</code>
          </td><td>Called after the component lands inside the target.</td>
        </tr>
      </tbody>
    </table>
    <pre><code>{snippets.target}</code></pre>
  </section>

  <section class="doc-section" id="channel">
    <h2><span class="num">05</span>portalChannel(seam)</h2>
    <p>
      A pub/sub bus shared by every frame on the seam — for your own events (<code>
        note:edited
      </code>, presence, theme sync). Data must be
      <code>structuredClone</code>-compatible. <code>"*"</code> receives every
      event; each <code>on()</code> returns an unsubscribe.
    </p>
    <pre><code>{snippets.channel}</code></pre>
  </section>

  <section class="doc-section" id="helpers">
    <h2><span class="num">06</span>Helpers</h2>
    <p>
      Inspect local portal state from anywhere — UI badges, guards, analytics.
    </p>
    <pre><code>{snippets.helpers}</code></pre>
  </section>

  <section class="doc-section" id="animations">
    <h2><span class="num">07</span>Animations</h2>
    <p>
      Web Animations helpers for enter/exit effects around transfers. All take
      an element, a target value and <code>&#123; duration, easing &#125;</code>
      options, and return the <code>Animation</code> so you can await or cancel it.
    </p>
    <pre><code>{snippets.animations}</code></pre>
  </section>

  <section class="doc-section" id="validation">
    <h2><span class="num">08</span>Validation</h2>
    <p>
      Pre-flight check against the local record: reports whether a gesture could
      start right now, with a human-readable <code>reason</code> when it can't (no
      host attached, already dragging, not present, disabled).
    </p>
    <pre><code>{snippets.validation}</code></pre>
  </section>

  <section class="doc-section" id="performance">
    <h2><span class="num">09</span>Performance</h2>
    <p>
      Cross-frame transfers are timed automatically and reported by
      <code>getTransferStats</code> as
      <code>&#123; average, min, max, count &#125;</code>. You can also record
      custom durations with <code>recordTransferTime</code> and wipe them with
      <code>clearTransferStats</code>.
    </p>
    <pre><code>{snippets.performance}</code></pre>
  </section>

  <section class="doc-section" id="debug">
    <h2><span class="num">10</span>Debug</h2>
    <p>
      <code>portalDebug</code> logs tagged events to the console, so transfer lifecycles
      are traceable end to end.
    </p>
    <pre><code>{snippets.debug}</code></pre>
  </section>
</main>

<SiteFooter />

<style>
  @import "../layout.css";

  .api {
    max-width: 920px;
    margin: 0 auto;
    padding: 40px 24px 80px;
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
        color: var(--accent);
      }
    }

    p {
      max-width: 68ch;
      color: var(--muted);
      line-height: 1.7;
    }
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
    padding: 20px 24px;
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

  table {
    width: 100%;
    margin: 20px 0 10px;
    border-collapse: collapse;
    font-size: 0.88rem;

    th,
    td {
      padding: 12px 16px;
      border: 1px solid var(--line);
      text-align: left;
      vertical-align: top;
      line-height: 1.55;
    }

    th {
      background: var(--accent-soft);
      color: var(--accent-ink);
      font-weight: 700;
      white-space: nowrap;
    }

    td {
      color: var(--muted);
      background: var(--panel);

      code {
        font-size: 0.82em;
      }
    }

    @media (max-width: 640px) {
      th,
      td {
        padding: 10px 12px;
      }
    }
  }

  @media (max-width: 640px) {
    .api {
      padding: 28px 18px 64px;
    }

    .topbar {
      margin-bottom: 44px;
    }

  }
</style>
