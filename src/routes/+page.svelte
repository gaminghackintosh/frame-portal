<script lang="ts">
  import { asset, resolve } from "$app/paths";
  import { page } from "$app/state";
  import { goto } from "$app/navigation";
  import { portalChannel } from "../lib";
  import SeoHead from "./_components/SeoHead.svelte";
  import SiteFooter from "./_components/SiteFooter.svelte";

  const logoUrl = asset("web-app-manifest-192x192.png");

  const bus = portalChannel("ui");
  let theme = $state<"light" | "dark">(
    typeof document !== "undefined" &&
      document.documentElement.dataset.theme === "dark"
      ? "dark"
      : "light",
  );

  function applyTheme(next: "light" | "dark") {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("frame-portal-theme", next);
    } catch {}
    bus.send("theme", next);
  }

  function toggleTheme() {
    theme = theme === "dark" ? "light" : "dark";
    applyTheme(theme);
  }

  bus.on("theme", (value) => {
    const next = value === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    theme = next;
  });

  const placements = [
    { value: "slot", label: "Dock to center" },
    { value: "drop", label: "Stay where dropped" },
  ] as const;
  let placement = $state<"slot" | "drop">("slot");

  $effect(() => {
    placement =
      page.url.searchParams.get("placement") === "drop" ? "drop" : "slot";
  });

  function setPlacement(value: string, event: MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    goto(resolve(`/?placement=${value}`), { reset: false });
  }

  const features = [
    {
      title: "Live transfer",
      text: "During one pointer gesture the component unmounts in one frame and mounts in another — no reload, no postMessage plumbing.",
      code: "{@attach portal({ seam, id, state })}",
    },
    {
      title: "State snapshots",
      text: "Only your $state crosses the boundary, as a structuredClone snapshot. The receiving frame mounts its own copy of the component.",
      code: "snapshot: structuredClone($state.snapshot(state))",
    },
    {
      title: "Ping-pong returns",
      text: "Drag back before release and the component returns mid-gesture; edits made on the way merge into your state.",
      code: "onReturn · onFinish({ placed })",
    },
    {
      title: "Drop targets",
      text: "Mark zones with portalTarget: hover highlighting, accept(state) validation, and the component lands inside the zone.",
      code: "{@attach portalTarget({ seam, accept })}",
    },
    {
      title: "Event bus",
      text: "portalChannel(seam) is a pub/sub channel shared by every frame — presence, edits, custom payloads, wildcard listeners.",
      code: "bus.send('note:edited', data)",
    },
    {
      title: "Drop animation",
      text: "A clone of the card flies from the release point to its final slot (~220 ms) while the real component appears.",
      code: "animateDrop() — Web Animations API",
    },
    {
      title: "Performance metrics",
      text: "Every cross-frame transfer is timed automatically. getTransferStats reports average, min, max and sample count per view.",
      code: "getTransferStats('desk', 'notes')",
    },
    {
      title: "Bus statistics",
      text: "portalStats(seam) counts sent/received messages and records peer frame IDs seen on the channel.",
      code: "portalStats('desk') → { sent, received, peers }",
    },
    {
      title: "Animation helpers",
      text: "portalScale, portalFade and portalSlide run Web Animations on any element — handy for enter/exit effects around transfers.",
      code: "portalScale(el, 1.1, { duration: 200 })",
    },
    {
      title: "Pre-flight validation",
      text: "validatePortalTransfer checks the local record before you start a gesture — catches missing hosts, disabled portal() and double-drags.",
      code: "validatePortalTransfer('desk', 'notes')",
    },
    {
      title: "Debug logging",
      text: "portalDebug(seam, id, event, data) writes tagged console lines, so transfer lifecycles are traceable end to end.",
      code: "portalDebug('desk', 'notes', 'received')",
    },
  ];

  const steps = [
    "pointerdown on the handle — gesture id, offset and size are captured",
    "pointer crosses the iframe edge — a transfer message with a state snapshot goes over BroadcastChannel",
    "the receiving frame mounts its registered view and confirms with accepted",
    "release decides: drop into a slot, a target zone, or bounce back home",
  ];

  const limits = [
    "Same-origin sibling iframes on one page",
    "State must survive structuredClone",
    "Both frames register the same { seam, id }",
    "Two frames per gesture — drop, then pick up again",
    "Svelte 5.29+",
  ];
</script>

<SeoHead
  title="frame-portal — move Svelte components across iframes"
  description="Move live Svelte 5 components between same-origin iframes with state snapshots, drag-and-drop targets and BroadcastChannel messaging."
  softwareSourceCode
/>

<main>
  <header class="topbar">
    <a class="wordmark" href={resolve("/")}>
      <img src={logoUrl} alt="logotype" width="28" height="28" />
      <span>frame-portal</span>
    </a>
    <nav class="topnav" aria-label="Primary">
      <a href={resolve("/#demo")}>Demo</a>
      <a href={`${resolve("/docs")}/`}>Docs</a>
      <a href={`${resolve("/api")}/`}>API</a>
      <a href={`${resolve("/playground")}/`}>Playground</a>
    </nav>
    <button class="theme-toggle" onclick={toggleTheme}>
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  </header>

  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">Svelte 5 · same-origin iframes</p>
      <h1>Components that<br /><span class="serif">cross the seam.</span></h1>
      <p class="intro">
        portal hands a live component from one iframe to another during a single
        pointer gesture. The receiving frame mounts its own copy with a
        structured-clone snapshot of your state — the DOM never travels.
      </p>
      <div class="hero-actions">
        <a class="btn primary" href="#demo">Try the demo</a>
        <a class="btn ghost" href="#quickstart">Quickstart</a>
      </div>
      <div class="install-hint" aria-label="Install frame-portal">
        <span class="install-label">Install with npm</span>
        <span class="install-command">npm i frame-portal</span>
        <span class="install-note">Zero dependencies</span>
      </div>
    </div>

    <div class="seam-visual" aria-hidden="true">
      <div class="sv-panel">
        <span class="sv-tag">frame A</span>
      </div>
      <div class="sv-seam"></div>
      <div class="sv-panel">
        <span class="sv-tag">frame B</span>
      </div>
      <div class="sv-card"></div>
    </div>
  </section>

  <section class="demo" id="demo">
    <div class="section-head">
      <p class="kicker">01 · Live demo</p>
      <h2>Two frames, one note</h2>
    </div>

    <div class="mode" aria-label="Drop placement">
      <span>After drop:</span>
      {#each placements as option}
        <a
          href={resolve(`/?placement=${option.value}`)}
          aria-current={option.value === placement ? "page" : undefined}
          onclick={(event) => setPlacement(option.value, event)}
        >
          {option.label}
        </a>
      {/each}
    </div>

    <div class="frames" aria-label="Two same-origin demo frames">
      {#each ["left", "right"] as side}
        <article>
          <h3>{side === "left" ? "Source frame" : "Destination frame"}</h3>
          <iframe
            title={`${side} frame`}
            src={`${resolve("/frame")}/?side=${side}&placement=${placement}`}
          ></iframe>
        </article>
      {/each}
    </div>

    <p class="hint">
      Grab the note's top bar and move it between the frames. Try the
      <strong>dock</strong> (rejects at 5 taps) and the <strong>vault</strong>
      (accepts only at 2+ taps) — hover shows accept/reject live. Hit
      <strong>Ping peer</strong> for the event bus,
      <strong>Scale / Fade / Slide</strong>
      for the animation helpers, and watch the
      <code>portalIsPresent</code>, bus and transfer-time chips update as you
      work.
    </p>
  </section>

  <section class="features" id="features">
    <div class="section-head">
      <p class="kicker">02 · Capabilities</p>
      <h2>More than drag &amp; drop</h2>
    </div>

    <div class="feature-grid">
      {#each features as feature, i}
        <article class="feature">
          <p class="feature-num">{String(i + 1).padStart(2, "0")}</p>
          <h3>{feature.title}</h3>
          <p>{feature.text}</p>
          <code>{feature.code}</code>
        </article>
      {/each}
    </div>
  </section>

  <section class="protocol" id="how">
    <div class="section-head">
      <p class="kicker">03 · Under the hood</p>
      <h2>The transfer protocol</h2>
    </div>

    <ol class="steps">
      {#each steps as step, i}
        <li>
          <span class="step-num">{i + 1}</span>
          <p>{step}</p>
        </li>
      {/each}
    </ol>
  </section>

  <section class="quickstart" id="quickstart">
    <div class="section-head">
      <p class="kicker">04 · Quickstart</p>
      <h2>Up and running</h2>
    </div>

    <pre><code
        >npm i frame-portal

// in EVERY participating iframe, before transfers can arrive
registerPortalView(&#123; seam: 'desk', id: 'notes' &#125;, Notes, (state) =&gt; (&#123;
  note: state,
  update: (change) =&gt; change(state)
&#125;));

// host element — present: true in the owner frame only
&lt;div &#123;@attach portal(&#123; seam: 'desk', id: 'notes', state: note, present: isSource &#125;)&#125;&gt;
  &#123;#if isSource&#125;&lt;Notes note=&#123;note&#125; update=&#123;(c) =&gt; c(note)&#125; /&gt;&#123;/if&#125;
&lt;/div&gt;</code
      ></pre>
  </section>

  <section class="limits">
    <p class="kicker">Good to know</p>
    <ul>
      {#each limits as limit}
        <li>{limit}</li>
      {/each}
    </ul>
  </section>
</main>

<SiteFooter />

<style>
  main {
    width: min(1120px, calc(100% - 40px));
    margin: 0 auto;
    padding: 40px 0 72px;
    color: var(--ink);
  }

  /* ---------- top bar ---------- */

  .topbar {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-bottom: 48px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--line);

    .topnav {
      display: flex;
      gap: 18px;

      a {
        color: var(--muted);
        font-size: 0.9rem;
        font-weight: 600;
        text-decoration: none;
        padding: 4px 0;

        &:hover {
          color: var(--accent-ink);
        }
      }
    }

    .wordmark {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 1.15rem;
      font-weight: 800;
      letter-spacing: -0.02em;
      text-decoration: none;
      color: inherit;

      img {
        display: block;
        border-radius: 6px;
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

  /* ---------- hero ---------- */

  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    gap: 48px;
    align-items: center;
    margin-bottom: 72px;

    .eyebrow {
      margin: 0 0 14px;
      color: var(--accent);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    h1 {
      margin: 0;
      font-size: clamp(2.4rem, 4.8vw, 3.6rem);
      letter-spacing: -0.03em;
      line-height: 1.1;

      .serif {
        font-family: var(--font-serif);
        font-style: italic;
        font-weight: 400;
        letter-spacing: -0.01em;
        color: var(--accent-ink);
      }
    }

    .intro {
      margin: 22px 0 0;
      max-width: 46ch;
      color: var(--muted);
      font-size: 1.08rem;
      line-height: 1.65;
    }

    .hero-actions {
      display: flex;
      gap: 12px;
      margin-top: 30px;
      flex-wrap: wrap;

      .btn {
        display: inline-block;
        padding: 11px 22px;
        border-radius: 8px;
        font-size: 0.92rem;
        font-weight: 650;
        text-decoration: none;

        &.primary {
          background: var(--accent);
          color: #fff;
          border: none;

          &:hover {
            background: var(--accent-ink);
          }
        }

        &.ghost {
          border: 1px solid var(--line);
          background: var(--panel);
          color: var(--ink);

          &:hover {
            border-color: var(--accent-line);
            color: var(--accent-ink);
          }
        }
      }
    }

    .install-hint {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px 10px;
      margin: 18px 0 0;
      font-size: 0.85rem;

      .install-label {
        color: var(--muted);
        font-weight: 650;
      }

      .install-command {
        padding: 7px 12px;
        border: 1px solid var(--accent-line);
        border-radius: 6px;
        background: var(--accent-soft);
        color: var(--accent-ink);
        font-weight: 750;
        letter-spacing: 0.01em;
      }

      .install-note {
        color: var(--faint);
      }
    }
  }

  /* animated seam visual */

  .seam-visual {
    position: relative;
    display: flex;
    height: 240px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel);
    overflow: hidden;

    .sv-panel {
      flex: 1;
      display: grid;
      place-items: center;
      background:
        linear-gradient(var(--frame-bg) 1px, transparent 1px) 0 0 / 100% 26px,
        var(--frame-bg);
    }

    .sv-seam {
      width: 2px;
      background: var(--line);
      position: relative;

      &::before {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--accent);
        animation: pulse 2s ease-in-out infinite;
      }
    }

    .sv-tag {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--frame-label);
    }

    .sv-card {
      position: absolute;
      top: 50%;
      left: 12%;
      width: 52px;
      height: 36px;
      margin-top: -18px;
      border-radius: 6px;
      background: var(--accent);
      animation: sv-travel 4.2s ease-in-out infinite;
    }
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
    50% {
      opacity: 0.6;
      transform: translate(-50%, -50%) scale(1.2);
    }
  }

  @keyframes sv-travel {
    0%,
    12% {
      left: 12%;
      opacity: 0;
      transform: scale(0.8);
    }
    20% {
      opacity: 1;
      transform: scale(1);
    }
    45%,
    55% {
      left: 78%;
    }
    80%,
    100% {
      left: 12%;
      opacity: 0;
      transform: scale(0.8);
    }
  }

  /* ---------- sections ---------- */

  .section-head {
    margin-bottom: 32px;

    h2 {
      margin: 0;
      font-size: clamp(1.6rem, 3.4vw, 2.2rem);
      letter-spacing: -0.02em;
    }
  }

  .kicker {
    margin: 0 0 12px;
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .demo {
    margin-bottom: 80px;

    .mode {
      display: flex;
      gap: 8px;
      align-items: center;
      margin-bottom: 20px;
      color: var(--faint);
      font-size: 0.85rem;

      a {
        padding: 6px 12px;
        border: 1px solid var(--line);
        border-radius: 4px;
        background: var(--panel);
        color: var(--muted);
        text-decoration: none;
        font-weight: 600;

        &:hover {
          border-color: var(--accent-line);
          color: var(--accent-ink);
        }

        &[aria-current="page"] {
          border-color: var(--accent-line);
          background: var(--accent-soft);
          color: var(--accent-ink);
        }
      }
    }

    .frames {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px;

      article {
        min-width: 0;
        padding: 20px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: var(--panel);
        box-shadow: var(--card-shadow);

        h3 {
          margin: 0 0 14px 2px;
          color: var(--faint);
          font-size: 0.85rem;
          font-weight: 650;
        }
      }

      iframe {
        display: block;
        width: 100%;
        height: 420px;
        border: 1px solid var(--line);
        border-radius: 6px;
        background: var(--frame-bg);
      }
    }

    .hint {
      margin: 24px 0 0;
      max-width: 70ch;
      color: var(--muted);
      line-height: 1.65;
      padding: 16px 20px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--frame-bg);
    }
  }

  /* ---------- features ---------- */

  .features {
    margin-bottom: 80px;

    .feature-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;

      .feature {
        display: flex;
        flex-direction: column;
        min-width: 0;
        padding: 24px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: var(--panel);
        box-shadow: var(--card-shadow);

        .feature-num {
          margin: 0 0 14px;
          color: var(--faint);
          font-family: var(--font-mono);
          font-size: 0.85rem;
          font-weight: 700;
        }

        h3 {
          margin: 0 0 10px;
          color: var(--ink);
          font-size: 1.05rem;
          font-weight: 700;
        }

        p {
          margin: 0 0 16px;
          color: var(--muted);
          font-size: 0.92rem;
          line-height: 1.6;
          flex: 1;
        }

        code {
          font-family: var(--font-mono);
          align-self: flex-start;
          padding: 4px 8px;
          border: 1px solid var(--line);
          border-radius: 4px;
          background: var(--frame-bg);
          color: var(--accent-ink);
          font-size: 0.76rem;
          overflow-x: auto;
          max-width: 100%;
        }
      }
    }
  }

  /* ---------- protocol ---------- */

  .protocol {
    margin-bottom: 80px;

    .steps {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin: 0;
      padding: 0;
      list-style: none;
      counter-reset: step;

      li {
        position: relative;
        padding: 20px;
        border: 1px solid var(--line);
        border-radius: 8px;
        background: var(--panel);
        box-shadow: var(--card-shadow);

        & + li::before {
          content: "→";
          position: absolute;
          left: -13px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--accent-line);
          font-weight: 700;
          font-size: 1.1rem;
          z-index: 1;
        }

        .step-num {
          display: grid;
          place-items: center;
          width: 28px;
          height: 28px;
          margin-bottom: 12px;
          border-radius: 4px;
          background: var(--accent-soft);
          color: var(--accent-ink);
          font-size: 0.8rem;
          font-weight: 700;
          font-family: var(--font-mono);
        }
      }

      p {
        margin: 0;
        color: var(--muted);
        font-size: 0.9rem;
        line-height: 1.6;
      }
    }
  }

  /* ---------- quickstart ---------- */

  .quickstart {
    margin-bottom: 64px;

    pre {
      font-family: var(--font-mono);
      overflow-x: auto;
      margin: 0;
      padding: 20px 24px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--panel);
      box-shadow: var(--card-shadow);
      color: var(--code-ink);
      font-size: 0.85rem;
      line-height: 1.7;
    }
  }

  /* ---------- limits ---------- */

  .limits {
    margin-bottom: 64px;
    padding: 24px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--frame-bg);
    box-shadow: var(--card-shadow);

    ul {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin: 0;
      padding: 0;
      list-style: none;

      li {
        padding: 8px 12px;
        border: 1px solid var(--line);
        border-radius: 4px;
        background: var(--panel);
        color: var(--muted);
        font-size: 0.85rem;
        font-weight: 500;
      }
    }
  }

  @media (max-width: 900px) {
    .hero {
      grid-template-columns: 1fr;
    }

    .features {
      .feature-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .protocol {
      .steps {
        grid-template-columns: repeat(2, minmax(0, 1fr));

        li + li::before {
          content: none;
        }
      }
    }

    .topbar {
      flex-wrap: wrap;
      gap: 16px;
    }
  }

  @media (max-width: 700px) {
    main {
      padding-top: 20px;
    }

    .demo {
      .frames {
        grid-template-columns: 1fr;
      }
    }

    .features {
      .feature-grid {
        grid-template-columns: 1fr;
      }
    }

    .protocol {
      .steps {
        grid-template-columns: 1fr;
      }
    }
  }
</style>
