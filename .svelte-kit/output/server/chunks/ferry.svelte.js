import "./server2.js";
import "./state.js";
// src/lib/ferry.svelte.ts
var views = /* @__PURE__ */ new Map();
var busChannels = /* @__PURE__ */ new Map();
var frameId = createId();
function createId() {
	return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
}
function recordKey(seam, id) {
	return `${seam}\u0000${id}`;
}
function registerPortalView(target, component, props) {
	const key = recordKey(target.seam, target.id);
	const view = {
		component,
		props: (state) => props(state)
	};
	views.set(key, view);
	return () => {
		if (views.get(key) === view) views.delete(key);
	};
}
/**
* A pub/sub channel shared by every frame on a seam. Messages are
* structured-cloned, so `data` must be cloneable.
*/
function portalChannel(seam) {
	let bus = busChannels.get(seam);
	if (!bus) {
		const channel = new BroadcastChannel(`portal-bus:${seam}`);
		const handlers = /* @__PURE__ */ new Map();
		bus = {
			channel,
			handlers
		};
		busChannels.set(seam, bus);
		channel.addEventListener("message", (event) => {
			const message = event.data;
			if (message?.kind !== "portal-bus" || message.seam !== seam || message.source === frameId) return;
			const stats = portalStats(seam);
			stats.received += 1;
			stats.peers.add(message.source);
			for (const key of [message.event, "*"]) handlers.get(key)?.forEach((handler) => handler(message.data, message.source));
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
				source: frameId
			});
		},
		on(event, handler) {
			let set = handlers.get(event);
			if (!set) {
				set = /* @__PURE__ */ new Set();
				handlers.set(event, set);
			}
			set.add(handler);
			return () => {
				set.delete(handler);
				if (set.size === 0) handlers.delete(event);
			};
		}
	};
}
var busStats = /* @__PURE__ */ new Map();
/**
* Get statistics for a portal channel
*/
function portalStats(seam) {
	let stats = busStats.get(seam);
	if (!stats) {
		stats = {
			sent: 0,
			received: 0,
			peers: /* @__PURE__ */ new Set()
		};
		busStats.set(seam, stats);
	}
	return stats;
}
/**
* portal performance monitoring - track transfer times
*/
var transferTimes = /* @__PURE__ */ new Map();
/**
* Get transfer performance statistics
*/
function getTransferStats(seam, id) {
	const key = recordKey(seam, id);
	const times = transferTimes.get(key);
	if (!times || times.length === 0) return null;
	return {
		average: times.reduce((a, b) => a + b, 0) / times.length,
		min: Math.min(...times),
		max: Math.max(...times),
		count: times.length
	};
}
export { portalChannel as n, registerPortalView as r, getTransferStats as t };

//# sourceMappingURL=ferry.svelte.js.map