<script lang="ts">
  import { asset, resolve } from "$app/paths";
  import { page } from "$app/state";
  import { goto } from "$app/navigation";
  import { portalChannel } from "../../lib";
  import SeoHead from "../_components/SeoHead.svelte";
  import SiteFooter from "../_components/SiteFooter.svelte";

  const logoUrl = asset("web-app-manifest-192x192.png");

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

  // Playground configuration
  let seam = $state("desk");
  let id = $state("notes");
  let placement = $state<"slot" | "drop">("slot");
  let side = $state<"left" | "right">("left");

  // Bus logging
  let logs = $state<
    Array<{ time: string; event: string; data: unknown; from?: string }>
  >([]);
  const bus = portalChannel("playground");

  bus.on("*", (data: unknown, from: string) => {
    logs = [
      { time: new Date().toLocaleTimeString(), event: "*", data, from },
      ...logs.slice(0, 49),
    ];
  });

  function sendTest() {
    bus.send("test", { seam, id, timestamp: Date.now() });
  }

  function clearLogs() {
    logs = [];
  }

  function openDemo() {
    goto(resolve(`/?seam=${seam}&id=${id}&placement=${placement}`));
  }
</script>

<SeoHead
  title="Playground — frame-portal"
  description="Try frame-portal in an interactive Svelte playground: configure iframe transfers and test BroadcastChannel messaging."
/>

<main class="playground">
  <header class="topbar">
    <a class="wordmark" href={resolve("/")}>
      <img src={logoUrl} alt="" width="28" height="28" />
      <span>frame-portal</span>
    </a>
    <nav class="topnav" aria-label="Primary">
      <a href={resolve("/#demo")}>Demo</a>
      <a href={`${resolve("/docs")}/`}>Docs</a>
      <a href={`${resolve("/api")}/`}>API</a>
      <a href={`${resolve("/playground")}/`} class="active">Playground</a>
    </nav>
    <button class="theme-toggle" onclick={toggleTheme}>
      {theme === "dark" ? "Light" : "Dark"}
    </button>
  </header>

  <section class="doc-head">
    <p class="kicker">Playground</p>
    <h1>Test & configure</h1>
    <p class="lede">
      Configure seam, id and placement, then test the event bus with live
      logging.
    </p>
  </section>

  <section class="config">
    <h2>Configuration</h2>
    <div class="form-grid">
      <div class="form-group">
        <label for="seam">Seam</label>
        <input id="seam" type="text" bind:value={seam} placeholder="desk" />
      </div>
      <div class="form-group">
        <label for="id">ID</label>
        <input id="id" type="text" bind:value={id} placeholder="notes" />
      </div>
      <div class="form-group">
        <label for="placement">Placement</label>
        <select id="placement" bind:value={placement}>
          <option value="slot">slot</option>
          <option value="drop">drop</option>
        </select>
      </div>
      <div class="form-group">
        <label for="side">Source side</label>
        <select id="side" bind:value={side}>
          <option value="left">left</option>
          <option value="right">right</option>
        </select>
      </div>
    </div>
    <div class="actions">
      <button class="btn primary" onclick={openDemo}>Open demo</button>
      <button
        class="btn"
        onclick={() => {
          seam = "desk";
          id = "notes";
          placement = "slot";
          side = "left";
        }}
      >
        Reset
      </button>
    </div>
  </section>

  <section class="bus-test">
    <h2>Event bus test</h2>
    <p>
      Using <code>portalChannel('playground')</code> — send a test message and watch
      it arrive.
    </p>
    <div class="actions">
      <button class="btn" onclick={sendTest}>Send test message</button>
      <button class="btn" onclick={clearLogs}>Clear logs</button>
    </div>
    <div class="log-panel">
      {#if logs.length === 0}
        <p class="empty-logs">No messages yet — click "Send test message"</p>
      {:else}
        <div class="log-list">
          {#each logs as log}
            <div class="log-entry">
              <span class="log-time">{log.time}</span>
              <span class="log-event">{log.event}</span>
              {#if log.from}
                <span class="log-from">from {log.from.slice(0, 8)}…</span>
              {/if}
              <span class="log-data">{JSON.stringify(log.data)}</span>
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </section>
</main>

<SiteFooter />

<style>
  @import "../layout.css";

  .playground {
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
    margin-bottom: 48px;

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
  }

  .config,
  .bus-test {
    margin-bottom: 48px;
    padding: 24px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: var(--panel);
    box-shadow: var(--card-shadow);

    h2 {
      margin: 0 0 20px;
      font-size: 1.3rem;
      font-weight: 700;
    }
  }

  .form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-bottom: 24px;

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;

      label {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--muted);
      }

      input,
      select {
        padding: 10px 12px;
        border: 1px solid var(--line);
        border-radius: 4px;
        background: var(--input-bg);
        color: var(--ink);
        font: inherit;
        font-size: 0.9rem;

        &:focus {
          outline: none;
          border-color: var(--accent-line);
        }
      }
    }
  }

  .actions {
    display: flex;
    gap: 12px;

    .btn {
      padding: 10px 20px;
      border-radius: 4px;
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      border: 1px solid var(--line);
      background: var(--panel);
      color: var(--ink);

      &.primary {
        background: var(--accent);
        color: #333;
        border: none;

        &:hover {
          background: var(--accent-ink);
        }
      }

      &:hover {
        border-color: var(--accent-line);
        color: var(--accent-ink);
      }
    }
  }

  .log-panel {
    margin-top: 20px;
    padding: 16px;
    border: 1px solid var(--line);
    border-radius: 6px;
    background: var(--frame-bg);
    max-height: 300px;
    overflow-y: auto;

    .empty-logs {
      margin: 0;
      color: var(--faint);
      font-size: 0.9rem;
      text-align: center;
    }

    .log-list {
      display: flex;
      flex-direction: column;
      gap: 8px;

      .log-entry {
        display: flex;
        gap: 12px;
        align-items: baseline;
        padding: 8px;
        border-radius: 4px;
        background: var(--panel);
        font-family: var(--font-mono);
        font-size: 0.8rem;

        .log-time {
          color: var(--faint);
          min-width: 70px;
        }

        .log-event {
          color: var(--accent-ink);
          font-weight: 600;
          min-width: 60px;
        }

        .log-from {
          color: var(--muted);
        }

        .log-data {
          color: var(--muted);
          word-break: break-all;
        }
      }
    }
  }

  @media (max-width: 640px) {
    .playground {
      padding: 28px 18px 64px;

      .form-grid {
        grid-template-columns: 1fr;
      }
    }
  }
</style>
