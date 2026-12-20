import { mount, unmount } from "svelte";
import type { Component } from "svelte";
import type { Attachment } from "svelte/attachments";
import portalPortal from "./FerryPortal.svelte";

type Props = Record<string, unknown>;

export type portalView = {
  component: Component;
  props: (state: unknown) => Props;
};

export type portalCallbacks<State = unknown> = {
  onTransfer?: (detail: { state: State; gesture: string }) => void;
  onReceive?: (detail: { state: State; gesture: string }) => void;
  onReturn?: (detail: { state: State; gesture: string }) => void;
  onFinish?: (detail: {
    state: State;
    gesture: string;
    placed: boolean;
  }) => void;
};

export type portalPlacement = "slot" | "drop";

export type portalTargetOptions = {
  seam: string;
  /** Restrict the target to one view id. Omit to accept any view on the seam. */
  id?: string;
  /** Return false to reject the hovered component (it cannot be dropped here). */
  accept?: (state: unknown) => boolean;
  /** Called when the dragged component enters/leaves this target. */
  onHover?: (hovering: boolean, accepted: boolean, state: unknown) => void;
  /** Called after the component is dropped into this target. */
  onDrop?: (state: unknown) => void;
};

export type portalBus = {
  /** Broadcast an event to every frame on this seam (except this one). */
  send: (event: string, data?: unknown) => void;
  /**
   * Listen for an event. Use `"*"` to receive every event.
   * Returns an unsubscribe function.
   */
  on: (
    event: string,
    handler: (data: unknown, from: string) => void,
  ) => () => void;
};

type portalOptions<State> = {
  seam: string;
  id: string;
  state: State;
  /** Which frame owns the component initially. The one not present stays empty until transfer. */
  present?: boolean;
  /** Disable dragging. */
  disabled?: boolean;
  /** CSS selector for the drag handle (defaults to [data-portal-handle], or whole element). */
  handle?: string;
  /**
   * Where the component lands after a successful drop in the receiving frame.
   * - 'slot' (default): return to the host element's normal layout position.
   * - 'drop': stay exactly where it was released.
   */
  placement?: portalPlacement;
} & portalCallbacks<State>;

type TransferMessage = {
  type: "transfer";
  seam: string;
  id: string;
  gesture: string;
  source: string;
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  snapshot: unknown;
};

type MoveMessage = Omit<TransferMessage, "snapshot" | "type"> & {
  type: "move";
};
type FinishMessage = Omit<
  Pick<TransferMessage, "type" | "seam" | "id" | "gesture" | "source">,
  "type"
> & {
  type: "finish";
};
type AcceptedMessage = Omit<
  Pick<TransferMessage, "type" | "seam" | "id" | "gesture" | "source">,
  "type"
> & {
  type: "accepted";
};
type VacateMessage = Omit<
  Pick<TransferMessage, "type" | "seam" | "id" | "gesture" | "source">,
  "type"
> & {
  type: "vacate";
  snapshot: unknown;
};
type ReturnMessage = Omit<TransferMessage, "snapshot" | "type"> & {
  type: "return";
};
type portalMessage =
  | TransferMessage
  | MoveMessage
  | FinishMessage
  | AcceptedMessage
  | VacateMessage
  | ReturnMessage;

type portalTarget = {
  element: HTMLElement;
  seam: string;
  id: string | undefined;
  accept: ((state: unknown) => boolean) | undefined;
  onHover: portalTargetOptions["onHover"];
  onDrop: portalTargetOptions["onDrop"];
};

type BusMessage = {
  kind: "portal-bus";
  seam: string;
  event: string;
  data: unknown;
  source: string;
};

type portalBusHandler = (data: unknown, from: string) => void;

type portalBusChannel = {
  channel: BroadcastChannel;
  handlers: Map<string, Set<portalBusHandler>>;
};

type portalRecord = {
  element: HTMLElement;
  id: string;
  seam: string;
  state: unknown;
  present: boolean;
  disabled: boolean;
  handle: string | undefined;
  placement: portalPlacement;
  callbacks: portalCallbacks<unknown>;
  channel: BroadcastChannel;
  portalRoot: HTMLDivElement | null;
  portal: ReturnType<typeof mount> | null;
  originalContent: DocumentFragment | null;
  gesture: string | null;
  dragging: boolean;
  transferred: boolean;
  accepted: boolean;
  originalStyle: string | null;
  initialStyle: string | null;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  dropLeft: number;
  dropTop: number;
  stopWindowDrag: (() => void) | null;
  acceptTimer: ReturnType<typeof setTimeout> | null;
  cleanup: (() => void) | null;
  pointerDown: ((event: PointerEvent) => void) | null;
  hoverTarget: portalTarget | null;
  hoverAccepted: boolean;
  dropTarget: portalTarget | null;
  startedAt: number;
  didTransfer: boolean;
};

const views = new Map<string, portalView>();
const records = new Map<string, portalRecord>();
const targets = new Map<string, Set<portalTarget>>();
const busChannels = new Map<string, portalBusChannel>();
const frameId = createId();

function createId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}

function recordKey(seam: string, id: string): string {
  return `${seam}\u0000${id}`;
}

export function registerPortalView<State, ViewProps extends Props>(
  target: { seam: string; id: string },
  component: Component<ViewProps>,
  props: (state: State) => ViewProps,
): () => void {
  const key = recordKey(target.seam, target.id);
  const view = {
    component: component as Component,
    props: (state: unknown) => props(state as State),
  };
  views.set(key, view);

  return () => {
    if (views.get(key) === view) views.delete(key);
  };
}

export function portalIsPresent(seam: string, id: string): boolean {
  const record = records.get(recordKey(seam, id));
  return !!record && (record.present || !!record.portal);
}

export function portalSnapshot<State = unknown>(
  seam: string,
  id: string,
): State | undefined {
  const record = records.get(recordKey(seam, id));
  return record?.state as State | undefined;
}

/**
 * Mark an element as a drop target for portal components on a seam.
 * While a compatible component is dragged over it, the element gets
 * `data-portal-hover` (accepted) or `data-portal-hover-rejected` (rejected by
 * `accept`). Dropping mounts the component inside this element.
 */
export function portalTarget(
  options: portalTargetOptions,
): Attachment<HTMLElement> {
  return (element) => {
    let set = targets.get(options.seam);
    if (!set) {
      set = new Set();
      targets.set(options.seam, set);
    }
    const target: portalTarget = {
      element,
      seam: options.seam,
      id: options.id,
      accept: options.accept,
      onHover: options.onHover,
      onDrop: options.onDrop,
    };
    set.add(target);

    return () => {
      set!.delete(target);
      if (set!.size === 0) targets.delete(options.seam);
    };
  };
}

/**
 * A pub/sub channel shared by every frame on a seam. Messages are
 * structured-cloned, so `data` must be cloneable.
 */
export function portalChannel(seam: string): portalBus {
  let bus = busChannels.get(seam);
  if (!bus) {
    const channel = new BroadcastChannel(`portal-bus:${seam}`);
    const handlers = new Map<string, Set<portalBusHandler>>();
    bus = { channel, handlers };
    busChannels.set(seam, bus);

    channel.addEventListener("message", (event: MessageEvent<BusMessage>) => {
      const message = event.data;
      if (
        message?.kind !== "portal-bus" ||
        message.seam !== seam ||
        message.source === frameId
      )
        return;
      const stats = portalStats(seam);
      stats.received += 1;
      stats.peers.add(message.source);
      for (const key of [message.event, "*"]) {
        handlers
          .get(key)
          ?.forEach((handler) => handler(message.data, message.source));
      }
    });
  }
  const { channel, handlers } = bus;

  return {
    send(event, data) {
      const stats = portalStats(seam);
      stats.sent += 1;
      channel.postMessage({
        kind: "portal-bus",
        seam,
        event,
        data,
        source: frameId,
      } satisfies BusMessage);
    },
    on(event, handler) {
      let set = handlers.get(event);
      if (!set) {
        set = new Set();
        handlers.set(event, set);
      }
      set.add(handler);
      return () => {
        set!.delete(handler);
        if (set!.size === 0) handlers.delete(event);
      };
    },
  };
}

function currentFrame(): HTMLIFrameElement {
  const frame = window.frameElement;
  if (!frame || frame.tagName !== "IFRAME") {
    throw new Error(
      "portal requires its component to be hosted in a same-origin iframe.",
    );
  }
  return frame as HTMLIFrameElement;
}

function isWithinFrame(
  frame: HTMLIFrameElement,
  x: number,
  y: number,
): boolean {
  const rect = frame.getBoundingClientRect();
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

function placeElement(record: portalRecord, x: number, y: number) {
  const frameRect = currentFrame().getBoundingClientRect();
  const left = x - frameRect.left - record.offsetX;
  const top = y - frameRect.top - record.offsetY;

  // Only clamp if the element would actually go outside the frame.
  // During initial pickup, allow it to stay where it naturally sits to avoid jumps.
  const maxLeft = Math.max(frameRect.width - record.width, 0);
  const maxTop = Math.max(frameRect.height - record.height, 0);
  let clampedLeft = left;
  let clampedTop = top;

  // Only apply bounds when the element is near or past the edge
  if (left < 0) clampedLeft = 0;
  else if (left > maxLeft) clampedLeft = maxLeft;
  if (top < 0) clampedTop = 0;
  else if (top > maxTop) clampedTop = maxTop;

  record.dropLeft = clampedLeft;
  record.dropTop = clampedTop;

  const style = record.element.style;
  style.position = "fixed";
  style.left = "0";
  style.top = "0";
  style.margin = "0";
  style.width = `${record.width}px`;
  style.height = `${record.height}px`;
  style.boxSizing = "border-box";
  style.zIndex = "2147483647";
  style.willChange = "transform";
  style.transition = "none";
  style.pointerEvents = "none";
  style.visibility = "visible";
  style.transform = `translate3d(${Math.round(clampedLeft)}px, ${Math.round(clampedTop)}px, 0)`;
}

function placeAtDrop(record: portalRecord) {
  const style = record.element.style;
  style.position = "fixed";
  style.left = "0";
  style.top = "0";
  style.margin = "0";
  style.width = `${record.width}px`;
  style.height = `${record.height}px`;
  style.boxSizing = "border-box";
  style.zIndex = "";
  style.willChange = "";
  style.transition = "none";
  style.pointerEvents = "";
  style.visibility = "visible";
  style.opacity = "";
  style.userSelect = "";
  style.transform = `translate3d(${Math.round(record.dropLeft)}px, ${Math.round(record.dropTop)}px, 0)`;
}

function finalizePlacement(record: portalRecord) {
  if (record.placement === "drop") placeAtDrop(record);
  else restoreInitialStyle(record);
}

function restoreInitialStyle(record: portalRecord) {
  if (record.initialStyle === null) record.element.removeAttribute("style");
  else record.element.setAttribute("style", record.initialStyle);
}

function hideSource(record: portalRecord) {
  restoreInitialStyle(record);
  record.element.style.visibility = "hidden";
}

// The component lives in another frame now: keep a faded, inert copy in the
// original slot as a ghost placeholder until the gesture ends.
function ghostSource(record: portalRecord) {
  restoreInitialStyle(record);
  const style = record.element.style;
  style.opacity = "0.35";
  style.pointerEvents = "none";
  style.userSelect = "none";
}

function clearHover(record: portalRecord) {
  const target = record.hoverTarget;
  if (target) {
    target.element.removeAttribute("data-portal-hover");
    target.element.removeAttribute("data-portal-hover-rejected");
    target.onHover?.(false, false, record.state);
  }
  record.hoverTarget = null;
  record.hoverAccepted = false;
}

function updateHoverTarget(record: portalRecord, x: number, y: number) {
  const frameRect = currentFrame().getBoundingClientRect();
  const under = document.elementsFromPoint(
    x - frameRect.left,
    y - frameRect.top,
  );
  const set = targets.get(record.seam);
  let hit: portalTarget | null = null;
  if (under.length && set) {
    for (const element of under) {
      for (const target of set) {
        if (target.id !== undefined && target.id !== record.id) continue;
        if (target.element === element || target.element.contains(element)) {
          hit = target;
          break;
        }
      }
      if (hit) break;
    }
  }
  const accepted = !!hit && (hit.accept ? hit.accept(record.state) : true);
  const previous = record.hoverTarget;
  const wasAccepted = record.hoverAccepted;
  if (previous === hit && wasAccepted === accepted) return;
  if (previous && previous !== hit) {
    previous.element.removeAttribute("data-portal-hover");
    previous.element.removeAttribute("data-portal-hover-rejected");
    previous.onHover?.(false, false, record.state);
  }
  record.hoverTarget = hit;
  record.hoverAccepted = accepted;
  if (hit) {
    hit.element.toggleAttribute("data-portal-hover", accepted);
    hit.element.toggleAttribute("data-portal-hover-rejected", !accepted);
    hit.onHover?.(true, accepted, record.state);
  }
}

function releaseDropTarget(record: portalRecord) {
  if (record.dropTarget) {
    record.dropTarget.element.removeEventListener(
      "pointerdown",
      record.pointerDown!,
    );
    record.dropTarget = null;
  }
}

function dropIntoTarget(record: portalRecord, target: portalTarget) {
  releaseDropTarget(record);
  if (record.portalRoot) target.element.append(record.portalRoot);
  record.dropTarget = target;
  if (record.pointerDown)
    target.element.addEventListener("pointerdown", record.pointerDown);
  hideSource(record);
  target.onDrop?.(record.state);
}

// Clone the card and fly it from the release point to its final slot,
// while the real component stays hidden until the clone lands.
// `clone` may be passed pre-made (e.g. before the portal is reparented).
function animateDrop(
  record: portalRecord,
  landing: HTMLElement,
  clone?: HTMLElement,
) {
  const fromLeft = record.dropLeft;
  const fromTop = record.dropTop;
  const previousTransition = landing.style.transition;
  landing.style.transition = "none";
  const toRect = landing.getBoundingClientRect();
  const dx = toRect.left - fromLeft;
  const dy = toRect.top - fromTop;
  if (Math.abs(dx) < 2 && Math.abs(dy) < 2) {
    // Very short distance: skip animation, just show immediately
    landing.style.opacity = "1";
    landing.style.transition = previousTransition;
    return;
  }

  const node = clone ?? (record.element.cloneNode(true) as HTMLElement);
  node.setAttribute("aria-hidden", "true");
  const style = node.style;
  style.position = "fixed";
  style.left = "0";
  style.top = "0";
  style.margin = "0";
  style.width = `${record.width}px`;
  style.height = `${record.height}px`;
  style.boxSizing = "border-box";
  style.zIndex = "2147483646";
  style.pointerEvents = "none";
  style.willChange = "transform";
  style.transition = "none";
  style.transform = `translate3d(${fromLeft}px, ${fromTop}px, 0)`;
  document.body.append(node);

  const previousOpacity = landing.style.opacity;
  landing.style.opacity = "0";
  const animation = node.animate(
    [
      { transform: `translate3d(${fromLeft}px, ${fromTop}px, 0)` },
      { transform: `translate3d(${toRect.left}px, ${toRect.top}px, 0)` },
    ],
    { duration: 220, easing: "cubic-bezier(.25,.1,.25,1)" },
  );
  const done = () => {
    landing.style.opacity = previousOpacity;
    landing.style.transition = previousTransition;
    node.remove();
  };
  animation.onfinish = done;
  animation.oncancel = done;
}

function clearPortal(record: portalRecord) {
  clearHover(record);
  releaseDropTarget(record);
  if (record.portal) {
    unmount(record.portal);
    record.portal = null;
  }
  if (record.portalRoot) {
    if (record.originalContent) {
      if (record.portalRoot.parentElement === record.element)
        record.element.insertBefore(record.originalContent, record.portalRoot);
      else record.element.append(record.originalContent);
    }
    record.portalRoot.remove();
    record.portalRoot = null;
  }
  record.originalContent = null;
}

function startWindowDrag(record: portalRecord, channel: BroadcastChannel) {
  stopWindowDrag(record);
  // When the component is mounted in this frame during a gesture, follow the pointer
  // locally too. Pointer capture usually keeps events on the source frame, but this
  // makes movement/responsiveness robust and smooth.
  const onMove = (event: PointerEvent) => {
    if (!record.portal || record.gesture == null) return;
    const frame = currentFrame();
    const rect = frame.getBoundingClientRect();
    const x = rect.left + event.clientX;
    const y = rect.top + event.clientY;
    placeElement(record, x, y);
  };
  const end = (event: PointerEvent) => {
    if (!record.portal || record.gesture == null) return;
    const frame = currentFrame();
    const rect = frame.getBoundingClientRect();
    const x = rect.left + event.clientX;
    const y = rect.top + event.clientY;
    // If released outside this frame, let the source handle finish via its own capture.
    if (!isWithinFrame(frame, x, y)) return;
    stopWindowDrag(record);
    channel.postMessage({
      type: "finish",
      seam: record.seam,
      id: record.id,
      gesture: record.gesture,
      source: frameId,
    } satisfies FinishMessage);
    const target = record.hoverAccepted ? record.hoverTarget : null;
    clearHover(record);
    if (target) {
      const clone = record.element.cloneNode(true) as HTMLElement;
      const landing = record.portalRoot ?? record.element;
      dropIntoTarget(record, target);
      animateDrop(record, landing, clone);
    } else {
      finalizePlacement(record);
      animateDrop(record, record.element);
    }
    record.present = true;
    record.callbacks.onFinish?.({
      state: record.state,
      gesture: record.gesture,
      placed: true,
    });
    record.dragging = false;
    record.gesture = null;
    record.transferred = false;
  };
  const cleanup = () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", end);
    window.removeEventListener("pointercancel", end);
    if (record.stopWindowDrag === cleanup) record.stopWindowDrag = null;
  };
  record.stopWindowDrag = cleanup;
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
}

function stopWindowDrag(record: portalRecord) {
  record.stopWindowDrag?.();
}

function hasSiblingFrameAtPoint(x: number, y: number): boolean {
  const ownFrame = currentFrame();
  return Array.from(ownFrame.ownerDocument.querySelectorAll("iframe")).some(
    (frame) => {
      if (frame === ownFrame || !isWithinFrame(frame, x, y)) return false;
      try {
        return !!frame.contentDocument;
      } catch {
        return false;
      }
    },
  );
}

// Convert a locally rendered component into portal mode so it can be
// dropped into a target zone (or kept in portal mode afterwards).
function mountPortalLocal(record: portalRecord): boolean {
  const view = views.get(recordKey(record.seam, record.id));
  if (!view) return false;

  clearPortal(record);
  record.originalContent = document.createDocumentFragment();
  while (record.element.firstChild) {
    record.originalContent.append(record.element.firstChild);
  }
  record.portalRoot = document.createElement("div");
  record.portalRoot.dataset.portalPortal = "";
  record.element.append(record.portalRoot);
  record.portal = mount(portalPortal, {
    target: record.portalRoot,
    props: {
      view,
      snapshot: snapshotState(record.state),
      onState: (state: unknown) => {
        record.state = state;
      },
    },
  });
  return true;
}

function receiveTransfer(
  record: portalRecord,
  channel: BroadcastChannel,
  message: TransferMessage,
) {
  if (!isWithinFrame(currentFrame(), message.x, message.y)) return;

  // Only an idle frame that does not already own the component may receive it.
  if (record.disabled || record.dragging || record.present) return;

  const view = views.get(recordKey(record.seam, record.id));
  if (!view) return;

  record.gesture = message.gesture;
  record.state = message.snapshot;
  record.offsetX = message.offsetX;
  record.offsetY = message.offsetY;
  record.width = message.width;
  record.height = message.height;
  record.dragging = true;
  record.transferred = true;
  record.present = true;
  if (record.initialStyle === null) record.element.removeAttribute("style");
  else record.element.setAttribute("style", record.initialStyle);

  clearPortal(record);
  record.originalContent = document.createDocumentFragment();
  while (record.element.firstChild) {
    record.originalContent.append(record.element.firstChild);
  }
  record.portalRoot = document.createElement("div");
  record.portalRoot.dataset.portalPortal = "";
  record.element.append(record.portalRoot);

  record.portal = mount(portalPortal, {
    target: record.portalRoot,
    props: {
      view,
      snapshot: message.snapshot,
      onState: (state: unknown) => {
        record.state = state;
      },
    },
  });
  placeElement(record, message.x, message.y);
  updateHoverTarget(record, message.x, message.y);
  record.callbacks.onReceive?.({
    state: record.state,
    gesture: message.gesture,
  });

  // Take over pointer tracking in this frame (pointer is now over this iframe).
  startWindowDrag(record, channel);
}

function receiveMessage(
  record: portalRecord,
  channel: BroadcastChannel,
  event: MessageEvent<portalMessage>,
  frameId: string,
) {
  const message = event.data;
  if (
    message.seam !== record.seam ||
    message.id !== record.id ||
    message.source === frameId
  )
    return;

  if (message.type === "transfer") {
    receiveTransfer(record, channel, message);
    // Confirm only if we actually mounted it.
    if (record.portal) {
      channel.postMessage({
        type: "accepted",
        seam: record.seam,
        id: record.id,
        gesture: message.gesture,
        source: frameId,
      } satisfies AcceptedMessage);
    }
    return;
  }

  if (message.type === "accepted" && record.gesture === message.gesture) {
    if (record.dragging && record.transferred) {
      record.accepted = true;
      if (record.acceptTimer) {
        clearTimeout(record.acceptTimer);
        record.acceptTimer = null;
      }
      ghostSource(record);
      record.callbacks.onTransfer?.({
        state: record.state,
        gesture: message.gesture,
      });
    }
    return;
  }

  if (message.type === "move" && record.gesture === message.gesture) {
    placeElement(record, message.x, message.y);
    updateHoverTarget(record, message.x, message.y);
    return;
  }

  if (message.type === "return" && record.gesture === message.gesture) {
    // The original owner came back over its own seam during the same gesture.
    if (record.portal) {
      const snapshot = snapshotState(record.state);
      stopWindowDrag(record);
      clearPortal(record);
      // Restore this host to its normal content/style; ownership goes back to source.
      if (record.initialStyle === null) record.element.removeAttribute("style");
      else record.element.setAttribute("style", record.initialStyle);
      record.present = false;
      channel.postMessage({
        type: "vacate",
        seam: record.seam,
        id: record.id,
        gesture: message.gesture,
        source: frameId,
        snapshot,
      } satisfies VacateMessage);
    }
    record.dragging = false;
    record.gesture = null;
    record.transferred = false;
    return;
  }

  if (message.type === "finish" && record.gesture === message.gesture) {
    stopWindowDrag(record);
    if (record.portal) {
      const target = record.hoverAccepted ? record.hoverTarget : null;
      clearHover(record);
      if (target) {
        // Drop into a registered target zone: the portal moves inside it.
        // Clone first — the element is emptied by the reparent.
        const clone = record.element.cloneNode(true) as HTMLElement;
        const landing = record.portalRoot ?? record.element;
        dropIntoTarget(record, target);
        animateDrop(record, landing, clone);
      } else {
        // Drop here: keep the mounted portal and place according to mode.
        finalizePlacement(record);
        animateDrop(record, record.element);
      }
      record.present = true;
      record.callbacks.onFinish?.({
        state: record.state,
        gesture: message.gesture,
        placed: true,
      });
    }
    record.dragging = false;
    record.gesture = null;
    record.transferred = false;
    return;
  }

  if (message.type === "vacate" && record.gesture === message.gesture) {
    if (record.portal) {
      stopWindowDrag(record);
      // This frame was displaying the component; give it up.
      clearPortal(record);
      hideSource(record);
      record.present = false;
      record.dragging = false;
      record.gesture = null;
      record.transferred = false;
    } else {
      // Original owner regains control after the component returned mid-gesture.
      record.state = applySnapshot(record.state, message.snapshot);
      record.present = true;
      record.transferred = false;
      record.accepted = false;
      record.callbacks.onReturn?.({
        state: record.state,
        gesture: message.gesture,
      });
      // Keep dragging active if the owner is still holding the pointer.
      if (!record.dragging) restoreInitialStyle(record);
    }
    return;
  }
}

function snapshotState(state: unknown): unknown {
  return structuredClone($state.snapshot(state));
}

function applySnapshot(target: unknown, snapshot: unknown): unknown {
  if (
    target &&
    snapshot &&
    typeof target === "object" &&
    typeof snapshot === "object" &&
    !Array.isArray(target) &&
    !Array.isArray(snapshot)
  ) {
    const t = target as Record<string, unknown>;
    const s = snapshot as Record<string, unknown>;
    for (const key of Object.keys(t)) {
      if (!(key in s)) delete t[key];
    }
    for (const [key, value] of Object.entries(s)) {
      t[key] = value;
    }
    return target;
  }
  return snapshot;
}

/**
 * portal bus statistics - track message counts and peer connections
 */
export type portalStats = {
  sent: number;
  received: number;
  peers: Set<string>;
};

const busStats = new Map<string, portalStats>();

/**
 * Get statistics for a portal channel
 */
export function portalStats(seam: string): portalStats {
  let stats = busStats.get(seam);
  if (!stats) {
    stats = {
      sent: 0,
      received: 0,
      peers: new Set(),
    };
    busStats.set(seam, stats);
  }
  return stats;
}

/**
 * Reset statistics for a portal channel
 */
export function resetPortalStats(seam: string): void {
  const stats = busStats.get(seam);
  if (stats) {
    stats.sent = 0;
    stats.received = 0;
    stats.peers.clear();
  }
}

/**
 * portal animation utilities - smooth transitions and effects
 */
export type portalAnimationOptions = {
  duration?: number;
  easing?: string;
  scale?: number;
};

/**
 * Create a smooth scale animation for portal components
 */
export function portalScale(
  element: HTMLElement,
  scale: number,
  options: portalAnimationOptions = {},
): Animation {
  const { duration = 200, easing = "ease-out" } = options;
  return element.animate(
    [{ transform: "scale(1)" }, { transform: `scale(${scale})` }],
    {
      duration,
      easing,
      fill: "forwards",
    },
  );
}

/**
 * Create a fade animation for portal components
 */
export function portalFade(
  element: HTMLElement,
  opacity: number,
  options: portalAnimationOptions = {},
): Animation {
  const { duration = 200, easing = "ease-out" } = options;
  return element.animate([{ opacity: "1" }, { opacity: String(opacity) }], {
    duration,
    easing,
    fill: "forwards",
  });
}

/**
 * Create a slide animation for portal components
 */
export function portalSlide(
  element: HTMLElement,
  direction: "left" | "right" | "up" | "down",
  distance: number = 20,
  options: portalAnimationOptions = {},
): Animation {
  const { duration = 200, easing = "ease-out" } = options;
  const transforms: Record<string, string[]> = {
    left: [`translateX(${distance}px)`, "translateX(0)"],
    right: [`translateX(-${distance}px)`, "translateX(0)"],
    up: [`translateY(${distance}px)`, "translateY(0)"],
    down: [`translateY(-${distance}px)`, "translateY(0)"],
  };

  return element.animate(
    [
      { transform: transforms[direction][0] },
      { transform: transforms[direction][1] },
    ],
    {
      duration,
      easing,
      fill: "forwards",
    },
  );
}

/**
 * portal validation utilities - check if components can be transferred
 */
export type portalValidationResult = {
  valid: boolean;
  reason?: string;
};

/**
 * Validate whether a portal transfer can start from this frame right now.
 * Checks the local record for the seam/id pair.
 */
export function validatePortalTransfer(
  seam: string,
  id: string,
): portalValidationResult {
  const record = records.get(recordKey(seam, id));
  if (!record) {
    return {
      valid: false,
      reason: "No portal() host attached for this seam/id",
    };
  }
  if (record.dragging) {
    return {
      valid: false,
      reason: "Component is already being transferred",
    };
  }
  if (!record.present && !record.portal) {
    return {
      valid: false,
      reason: "Component is not present in this frame",
    };
  }
  if (record.disabled) {
    return {
      valid: false,
      reason: "portal() is disabled for this host",
    };
  }
  return { valid: true };
}

/**
 * Log a tagged portal event to the console. Opt-in — call it from your own
 * callbacks to trace transfer lifecycles.
 */
export function portalDebug(
  seam: string,
  id: string,
  event: string,
  data?: unknown,
): void {
  console.log(`[portal:${seam}:${id}] ${event}`, data ?? "");
}

/**
 * portal performance monitoring - track transfer times
 */
const transferTimes = new Map<string, number[]>();

/**
 * Record a transfer time for performance analysis
 */
export function recordTransferTime(
  seam: string,
  id: string,
  duration: number,
): void {
  const key = recordKey(seam, id);
  let times = transferTimes.get(key);
  if (!times) {
    times = [];
    transferTimes.set(key, times);
  }
  times.push(duration);
  // Keep only last 100 measurements
  if (times.length > 100) times.shift();
}

/**
 * Get transfer performance statistics
 */
export function getTransferStats(
  seam: string,
  id: string,
): {
  average: number;
  min: number;
  max: number;
  count: number;
} | null {
  const key = recordKey(seam, id);
  const times = transferTimes.get(key);
  if (!times || times.length === 0) return null;

  const sum = times.reduce((a, b) => a + b, 0);
  return {
    average: sum / times.length,
    min: Math.min(...times),
    max: Math.max(...times),
    count: times.length,
  };
}

/**
 * Clear transfer time statistics
 */
export function clearTransferStats(seam: string, id: string): void {
  const key = recordKey(seam, id);
  transferTimes.delete(key);
}

export function portal<State>(
  options: portalOptions<State>,
): Attachment<HTMLElement> {
  return (element) => {
    const key = recordKey(options.seam, options.id);
    const applyOptions = (record: portalRecord) => {
      // While a portal is mounted it owns the truth about the state; the
      // `state` option may hold a stale local placeholder on receivers.
      if (!record.portal) record.state = options.state;
      record.present = options.present ?? record.present;
      record.disabled = options.disabled ?? false;
      record.handle = options.handle;
      record.placement = options.placement ?? record.placement;
      record.callbacks = {
        onTransfer:
          options.onTransfer as portalCallbacks<unknown>["onTransfer"],
        onReceive: options.onReceive as portalCallbacks<unknown>["onReceive"],
        onReturn: options.onReturn as portalCallbacks<unknown>["onReturn"],
        onFinish: options.onFinish as portalCallbacks<unknown>["onFinish"],
      };
    };

    const existing = records.get(key);
    if (existing && existing.element === element) {
      // Svelte re-ran the attachment on the same element: refresh options
      // and keep the original listeners and cleanup.
      applyOptions(existing);
      if (!existing.present && !existing.portal && !existing.dragging) {
        existing.initialStyle = element.getAttribute("style");
        hideSource(existing);
      } else if (existing.present && !existing.portal && !existing.dragging) {
        if (
          existing.placement === "drop" &&
          (existing.dropLeft !== 0 || existing.dropTop !== 0)
        )
          placeAtDrop(existing);
        else restoreInitialStyle(existing);
      }
      return existing.cleanup ?? undefined;
    }
    if (existing) existing.cleanup?.();

    const channel = new BroadcastChannel(`portal:${options.seam}`);
    const record: portalRecord = {
      element,
      id: options.id,
      seam: options.seam,
      state: options.state,
      present: options.present ?? true,
      disabled: options.disabled ?? false,
      handle: options.handle,
      placement: options.placement ?? "slot",
      callbacks: {
        onTransfer:
          options.onTransfer as portalCallbacks<unknown>["onTransfer"],
        onReceive: options.onReceive as portalCallbacks<unknown>["onReceive"],
        onReturn: options.onReturn as portalCallbacks<unknown>["onReturn"],
        onFinish: options.onFinish as portalCallbacks<unknown>["onFinish"],
      },
      channel,
      portalRoot: null,
      portal: null,
      originalContent: null,
      gesture: null,
      dragging: false,
      transferred: false,
      accepted: false,
      originalStyle: null,
      initialStyle: element.getAttribute("style"),
      offsetX: 0,
      offsetY: 0,
      width: 0,
      height: 0,
      dropLeft: 0,
      dropTop: 0,
      stopWindowDrag: null,
      acceptTimer: null,
      cleanup: null,
      pointerDown: null,
      hoverTarget: null,
      hoverAccepted: false,
      dropTarget: null,
      startedAt: 0,
      didTransfer: false,
    };
    records.set(key, record);

    if (!record.present) {
      hideSource(record);
    }

    const onMessage = (event: MessageEvent<portalMessage>) =>
      receiveMessage(record, channel, event, frameId);
    const onPointerDown = (event: PointerEvent) => {
      if (record.disabled || !record.present || record.dragging) return;
      const bound = event.currentTarget as HTMLElement;
      // Stale listeners may remain on previous drop targets.
      if (bound !== element && record.portalRoot?.parentElement !== bound)
        return;
      const target = event.target;
      const handleSelector = record.handle ?? "[data-portal-handle]";
      const handle = bound.querySelector(handleSelector);
      if (
        event.button !== 0 ||
        !event.isPrimary ||
        (handle && (!(target instanceof Node) || !handle.contains(target))) ||
        (target instanceof Element &&
          target.closest(
            'button, input, textarea, select, a, [contenteditable="true"]',
          ))
      ) {
        return;
      }

      // If the component currently lives inside a drop target, pull the
      // portal back into the host element so it becomes the drag card again.
      if (record.portalRoot && record.portalRoot.parentElement !== element) {
        element.append(record.portalRoot);
        releaseDropTarget(record);
      }

      const rect = element.getBoundingClientRect();
      record.originalStyle = element.getAttribute("style");
      record.offsetX = event.clientX - rect.left;
      record.offsetY = event.clientY - rect.top;
      record.width = rect.width;
      record.height = rect.height;
      record.gesture = createId();
      record.dragging = true;
      record.transferred = false;
      record.accepted = false;
      record.startedAt = performance.now();
      record.didTransfer = false;
      element.setPointerCapture(event.pointerId);
      // Record initial position for smooth pickup - don't apply fixed yet,
      // only on first move to avoid layout jump.
      record.dropLeft = rect.left;
      record.dropTop = rect.top;
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!record.dragging || !record.gesture) return;

      const frame = currentFrame();
      const rect = frame.getBoundingClientRect();
      const x = rect.left + event.clientX;
      const y = rect.top + event.clientY;

      // Apply fixed positioning on first move to avoid jump
      if (record.element.style.position !== "fixed") {
        placeElement(record, x, y);
      }

      if (!record.transferred && hasSiblingFrameAtPoint(x, y)) {
        const message: TransferMessage = {
          type: "transfer",
          seam: record.seam,
          id: record.id,
          gesture: record.gesture,
          source: frameId,
          x,
          y,
          offsetX: record.offsetX,
          offsetY: record.offsetY,
          width: record.width,
          height: record.height,
          snapshot: snapshotState(record.state),
        };
        channel.postMessage(message);
        record.transferred = true;
        record.didTransfer = true;
        record.accepted = false;
        clearHover(record);
        // Keep the card glued to the nearest wall of its frame block.
        placeElement(record, x, y);
        // Ghost state: the card is "in transit" until the receiver accepts
        // (hideSource) or the gesture returns/fails (styles are restored).
        record.element.style.opacity = "0.4";
        // Safety: if nobody accepts quickly, restore locally so the component never disappears.
        if (record.acceptTimer) clearTimeout(record.acceptTimer);
        record.acceptTimer = setTimeout(() => {
          record.acceptTimer = null;
          if (record.transferred && !record.accepted && record.dragging) {
            record.transferred = false;
            restoreInitialStyle(record);
            placeElement(record, x, y);
          }
        }, 120);
        return;
      }

      if (record.transferred) {
        if (isWithinFrame(frame, x, y)) {
          const message: ReturnMessage = {
            type: "return",
            seam: record.seam,
            id: record.id,
            gesture: record.gesture,
            source: frameId,
            x,
            y,
            offsetX: record.offsetX,
            offsetY: record.offsetY,
            width: record.width,
            height: record.height,
          };
          channel.postMessage(message);
          record.transferred = false;
          if (record.acceptTimer) {
            clearTimeout(record.acceptTimer);
            record.acceptTimer = null;
          }
          record.accepted = false;
          restoreInitialStyle(record);
          placeElement(record, x, y);
          record.callbacks.onReturn?.({
            state: record.state,
            gesture: record.gesture,
          });
          return;
        }

        const message: MoveMessage = {
          type: "move",
          seam: record.seam,
          id: record.id,
          gesture: record.gesture,
          source: frameId,
          x,
          y,
          offsetX: record.offsetX,
          offsetY: record.offsetY,
          width: record.width,
          height: record.height,
        };
        channel.postMessage(message);
        // Keep the card glued to the nearest wall of its frame block
        // while it is dragged over the sibling frame's area.
        placeElement(record, x, y);
      } else {
        placeElement(record, x, y);
        updateHoverTarget(record, x, y);
      }
    };
    const onPointerFinish = () => {
      if (!record.dragging || !record.gesture) return;
      if (record.acceptTimer) {
        clearTimeout(record.acceptTimer);
        record.acceptTimer = null;
      }
      if (record.transferred && record.accepted) {
        channel.postMessage({
          type: "finish",
          seam: record.seam,
          id: record.id,
          gesture: record.gesture,
          source: frameId,
        } satisfies FinishMessage);
        hideSource(record);
        record.present = false;
        record.callbacks.onFinish?.({
          state: record.state,
          gesture: record.gesture,
          placed: true,
        });
      } else {
        // No confirmed receiver (or it returned) — the component stays here.
        const target = record.hoverAccepted ? record.hoverTarget : null;
        clearHover(record);
        if (target) {
          if (!record.portal) mountPortalLocal(record);
          if (record.portalRoot) {
            // Clone before the reparent empties the host element.
            const clone = record.element.cloneNode(true) as HTMLElement;
            const landing = record.portalRoot;
            dropIntoTarget(record, target);
            animateDrop(record, landing, clone);
          } else {
            finalizePlacement(record);
          }
        } else {
          finalizePlacement(record);
          animateDrop(record, record.element);
        }
        record.present = true;
        if (record.transferred) {
          record.callbacks.onFinish?.({
            state: record.state,
            gesture: record.gesture,
            placed: false,
          });
        }
      }
      if (record.didTransfer && record.startedAt) {
        recordTransferTime(
          record.seam,
          record.id,
          performance.now() - record.startedAt,
        );
      }
      record.dragging = false;
      record.gesture = null;
      record.transferred = false;
      record.accepted = false;
      record.didTransfer = false;
    };

    record.pointerDown = onPointerDown;
    channel.addEventListener("message", onMessage);
    element.addEventListener("pointerdown", onPointerDown);
    element.addEventListener("pointermove", onPointerMove);
    element.addEventListener("pointerup", onPointerFinish);
    element.addEventListener("pointercancel", onPointerFinish);

    const destroy = () => {
      channel.removeEventListener("message", onMessage);
      channel.close();
      element.removeEventListener("pointerdown", onPointerDown);
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerup", onPointerFinish);
      element.removeEventListener("pointercancel", onPointerFinish);
      if (record.acceptTimer) {
        clearTimeout(record.acceptTimer);
        record.acceptTimer = null;
      }
      stopWindowDrag(record);
      clearPortal(record);
      if (record.initialStyle === null) element.removeAttribute("style");
      else element.setAttribute("style", record.initialStyle);
      if (records.get(key) === record) records.delete(key);
    };
    record.cleanup = destroy;
    return destroy;
  };
}
