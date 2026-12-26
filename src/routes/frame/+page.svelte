<script lang="ts">
  import { page } from "$app/state";
  import Notes, { type NoteState } from "./Notes.svelte";
  import SeoHead from "../_components/SeoHead.svelte";
  import {
    portal,
    portalTarget,
    portalChannel,
    portalIsPresent,
    portalStats,
    portalScale,
    portalFade,
    portalSlide,
    registerPortalView,
    portalDebug,
    getTransferStats,
  } from "../../lib";

  let side = $state("frame");
  const isSource = $derived(side === "left");
  let placement = $state<"slot" | "drop">("slot");

  $effect(() => {
    const params = page.url.searchParams;
    side = params.get("side") ?? "frame";
    placement = params.get("placement") === "drop" ? "drop" : "slot";
  });
  let note = $state<NoteState>({
    title: "A note in transit",
    text: "Edit me, then pull the top bar across the seam.",
    count: 0,
  });
  let status = $state("");
  const bus = portalChannel("desk");
  bus.on("arrived", () => (status = "peer frame got it"));

  // Ping and bus stats only
  let pings = $state(0);
  let pingSent = $state(0);
  let presentNow = $state(false);
  let busStats = $state({ sent: 0, received: 0, peers: 0 });
  let transferStats = $state(getTransferStats("desk", "notes"));

  $effect(() => {
    const timer = setInterval(() => {
      presentNow = portalIsPresent("desk", "notes");
      transferStats = getTransferStats("desk", "notes");
      const stats = portalStats("desk");
      busStats = {
        sent: stats.sent,
        received: stats.received,
        peers: stats.peers.size,
      };
    }, 400);
    return () => clearInterval(timer);
  });

  bus.on("ping", (_data, from) => {
    pings += 1;
    status = `ping #${pings} from ${from}`;
    bus.send("pong", pings);
  });

  bus.on("pong", (_data, from) => {
    status = `pong from ${from}`;
  });

  function ping() {
    pingSent += 1;
    bus.send("ping", pingSent);
    status = `ping #${pingSent} sent`;
  }

  const ui = portalChannel("ui");
  ui.on("theme", (value) => {
    const next = value === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("frame-portal-theme", next);
    } catch {}
  });

  registerPortalView<
    NoteState,
    { note: NoteState; update: (change: (note: NoteState) => void) => void }
  >({ seam: "desk", id: "notes" }, Notes, (state) => ({
    note: state,
    update: (change) => change(state),
  }));
</script>

<SeoHead
  title={`${side} frame — frame-portal`}
  description="Interactive iframe transfer demo."
  noindex
/>

<main class="frame" class:destination={!isSource}>
  <p class="seam-label">{isSource ? "SOURCE" : "DESTINATION"}</p>
  <div class="stage">
    <div
      class="card"
      {@attach portal({
        seam: "desk",
        id: "notes",
        state: note,
        present: isSource,
        handle: "[data-portal-handle]",
        placement,
        onTransfer: () => {
          status = "crossing…";
          portalDebug("desk", "notes", "transfer-started");
        },
        onReceive: ({ state }) => {
          status = `arrived · taps=${(state as NoteState).count}`;
          bus.send("arrived");
          portalDebug("desk", "notes", "received", state);
        },
        onReturn: () => {
          status = "returned";
          portalDebug("desk", "notes", "returned");
        },
        onFinish: ({ placed }) => {
          if (placed && !status.startsWith("dropped")) {
            status = "docked";
            portalDebug("desk", "notes", "finished", { placed });
          }
        },
      })}
    >
      {#if isSource}
        <Notes {note} update={(change) => change(note)} />
      {/if}
    </div>
    {#if !isSource}
      <p class="empty" aria-hidden="true">Drop the note here.</p>
    {/if}
    <div
      class="dock"
      {@attach portalTarget({
        seam: "desk",
        id: "notes",
        accept: (state) => (state as { count?: number })?.count !== 5,
        onDrop: () => {
          status = "dropped into dock";
          portalDebug("desk", "notes", "dropped-dock");
        },
      })}
    >
      <span>dock</span>
    </div>
  </div>
  <div class="console">
    <button class="ping" onclick={ping}>Ping peer</button>
    <span class="chip" class:on={presentNow}>
      present: {presentNow ? "yes" : "no"}
    </span>
    <span class="chip">bus: {busStats.sent} tx / {busStats.received} rx</span>
    {#if transferStats}
      <span class="chip">transfer: {transferStats.average.toFixed(1)}ms</span>
    {/if}
  </div>
  <p class="status">{status}</p>
</main>

<style>
  :global(body) {
    min-width: 330px;
    min-height: 100vh;
    background: var(--frame-bg);
  }

  .frame {
    position: relative;
    display: grid;
    min-height: 390px;
    place-items: center;
    overflow: hidden;
    background: linear-gradient(
        90deg,
        transparent 49.8%,
        rgb(99 102 241 / 14%) 50%,
        transparent 50.2%
      ),
      var(--frame-bg);

    .seam-label {
      position: absolute;
      top: 12px;
      left: 14px;
      margin: 0;
      color: var(--frame-label);
      font-size: 0.64rem;
      font-weight: 700;
      letter-spacing: 0.12em;
    }

    .stage {
      position: relative;
      display: grid;
      place-items: center;
      min-height: 260px;
      min-width: 290px;

      .card {
        position: relative;
        z-index: 1;
        transition: transform 0.3s ease;
      }

      .empty {
        position: absolute;
        margin: 0;
        padding: 18px 22px;
        border: 1px dashed var(--empty-line);
        border-radius: 8px;
        color: var(--empty-ink);
        font-size: 0.82rem;
        pointer-events: none;
      }

      .dock {
        position: absolute;
        left: 50%;
        bottom: 40px;
        transform: translateX(-50%);
        padding: 10px 16px;
        border: 1px dashed var(--empty-line);
        border-radius: 8px;
        color: var(--empty-ink);
        font-size: 0.72rem;
        transition:
          border-color 0.15s,
          background 0.15s;

        &:global([data-portal-hover]) {
          border-color: var(--accent);
          border-style: solid;
          background: var(--dock-hover-bg);
          color: var(--accent-ink);
        }

        &:global([data-portal-hover-rejected]) {
          border-color: var(--reject);
          background: var(--reject-bg);
          color: var(--reject-ink);
        }
      }
    }

    .console {
      position: absolute;
      bottom: 12px;
      left: 12px;
      right: 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;

      .ping {
        padding: 6px 12px;
        border: 1px solid var(--line);
        border-radius: 6px;
        background: var(--panel);
        color: var(--accent-ink);
        cursor: pointer;
        font: inherit;
        font-size: 0.72rem;
        font-weight: 600;

        &:hover {
          border-color: var(--accent-line);
        }
      }

      .chip {
        padding: 4px 10px;
        border: 1px solid var(--line);
        border-radius: 999px;
        background: var(--panel);
        color: var(--faint);
        font-size: 0.68rem;
        font-weight: 600;
        white-space: nowrap;

        &.on {
          border-color: var(--accent-line);
          color: var(--accent-ink);
        }
      }
    }

    .status {
      position: absolute;
      bottom: 0;
      right: 12px;
      margin: 0;
      color: var(--status);
      font-size: 0.68rem;
      min-height: 1em;
    }
  }
</style>
