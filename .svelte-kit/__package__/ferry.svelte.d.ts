import type { Component } from "svelte";
import type { Attachment } from "svelte/attachments";
type Props = Record<string, unknown>;
export type portalView = {
    component: Component;
    props: (state: unknown) => Props;
};
export type portalCallbacks<State = unknown> = {
    onTransfer?: (detail: {
        state: State;
        gesture: string;
    }) => void;
    onReceive?: (detail: {
        state: State;
        gesture: string;
    }) => void;
    onReturn?: (detail: {
        state: State;
        gesture: string;
    }) => void;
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
    on: (event: string, handler: (data: unknown, from: string) => void) => () => void;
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
export declare function registerPortalView<State, ViewProps extends Props>(target: {
    seam: string;
    id: string;
}, component: Component<ViewProps>, props: (state: State) => ViewProps): () => void;
export declare function portalIsPresent(seam: string, id: string): boolean;
export declare function portalSnapshot<State = unknown>(seam: string, id: string): State | undefined;
/**
 * Mark an element as a drop target for portal components on a seam.
 * While a compatible component is dragged over it, the element gets
 * `data-portal-hover` (accepted) or `data-portal-hover-rejected` (rejected by
 * `accept`). Dropping mounts the component inside this element.
 */
export declare function portalTarget(options: portalTargetOptions): Attachment<HTMLElement>;
/**
 * A pub/sub channel shared by every frame on a seam. Messages are
 * structured-cloned, so `data` must be cloneable.
 */
export declare function portalChannel(seam: string): portalBus;
/**
 * portal bus statistics - track message counts and peer connections
 */
export type portalStats = {
    sent: number;
    received: number;
    peers: Set<string>;
};
/**
 * Get statistics for a portal channel
 */
export declare function portalStats(seam: string): portalStats;
/**
 * Reset statistics for a portal channel
 */
export declare function resetPortalStats(seam: string): void;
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
export declare function portalScale(element: HTMLElement, scale: number, options?: portalAnimationOptions): Animation;
/**
 * Create a fade animation for portal components
 */
export declare function portalFade(element: HTMLElement, opacity: number, options?: portalAnimationOptions): Animation;
/**
 * Create a slide animation for portal components
 */
export declare function portalSlide(element: HTMLElement, direction: "left" | "right" | "up" | "down", distance?: number, options?: portalAnimationOptions): Animation;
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
export declare function validatePortalTransfer(seam: string, id: string): portalValidationResult;
/**
 * Log a tagged portal event to the console. Opt-in — call it from your own
 * callbacks to trace transfer lifecycles.
 */
export declare function portalDebug(seam: string, id: string, event: string, data?: unknown): void;
/**
 * Record a transfer time for performance analysis
 */
export declare function recordTransferTime(seam: string, id: string, duration: number): void;
/**
 * Get transfer performance statistics
 */
export declare function getTransferStats(seam: string, id: string): {
    average: number;
    min: number;
    max: number;
    count: number;
} | null;
/**
 * Clear transfer time statistics
 */
export declare function clearTransferStats(seam: string, id: string): void;
export declare function portal<State>(options: portalOptions<State>): Attachment<HTMLElement>;
export {};
