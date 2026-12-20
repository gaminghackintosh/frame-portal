# frame-portal

![frame-portal logo](https://raw.githubusercontent.com/gaminghackintosh/frame-portal/main/static/500px-Svelte_Logo.png)

Move a live Svelte 5 component across same-origin iframe seams.

![Svelte 5.29+](https://img.shields.io/badge/Svelte-5.29+-FF3E00?style=flat-square&logo=svelte&logoColor=white)
![TypeScript 6.0.3](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-16A34A?style=flat-square)
![BroadcastChannel](https://img.shields.io/badge/Browser-BroadcastChannel-6B7280?style=flat-square)
![MIT License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

`frame-portal` hands a registered component from one iframe to another during a pointer gesture. The receiving iframe mounts its own version of the component with a `structuredClone` snapshot of the Svelte state; the DOM is never sent through the channel.

## Requirements

- Svelte 5.29 or newer
- Same-origin sibling iframes on the same page
- A browser with `BroadcastChannel` and `structuredClone`

## Install

```sh
npm install frame-portal
```

## Quick start

Register the component in **both** iframes before attaching `portal`. Each iframe uses the same view ID and prop mapper. The source starts with `present: true`; the destination starts with `present: false`.

```svelte
<script lang="ts">
  import { portal, registerPortalView } from 'frame-portal';
  import Notes, { type NoteState } from './Notes.svelte';

  const present = true; // Use false in the receiving iframe.
  let note = $state<NoteState>({ title: 'Notes', text: '', count: 0 });

  registerPortalView<
    NoteState,
    { note: NoteState; update: (change: (note: NoteState) => void) => void }
  >({ seam: 'desk', id: 'notes' }, Notes, (state) => ({
    note: state,
    update: (change) => change(state)
  }));
</script>

<div
  {@attach portal({
    seam: 'desk',
    id: 'notes',
    state: note,
    present,
    handle: '[data-portal-handle]'
  })}
>
  {#if present}
    <Notes note={note} update={(change) => change(note)} />
  {/if}
</div>
```

Give each iframe the same `seam` and `id`. The destination's host element stays empty until it receives the component. Mark a part of the component with `data-portal-handle` to start the gesture there; by default, `portal` looks for `[data-portal-handle]` and falls back to the host element if none is found.

## API

### `portal(options)`

Use with Svelte's `{@attach ...}` directive.

| Option       | Type                                   | Default                | Description                                                                                                 |
| :----------- | :------------------------------------- | :--------------------- | :---------------------------------------------------------------------------------------------------------- |
| `seam`       | `string`                               | —                      | Channel name shared by the frames.                                                                          |
| `id`         | `string`                               | —                      | Registered view and component instance ID.                                                                  |
| `state`      | `State`                                | —                      | Reactive state to snapshot and pass to the receiving view.                                                  |
| `present`    | `boolean`                              | `true`                 | Whether this frame initially owns and renders the component.                                                |
| `disabled`   | `boolean`                              | `false`                | Prevents starting a gesture from this frame.                                                                |
| `handle`     | `string`                               | `[data-portal-handle]` | CSS selector for the gesture handle.                                                                        |
| `placement`  | `'slot' \| 'drop'`                     | `'slot'`               | On release, return to the receiver host's layout position (`slot`) or stay where released (`drop`).         |
| `onTransfer` | `({ state, gesture }) => void`         | —                      | Called in the source after the receiving frame accepts the component.                                       |
| `onReceive`  | `({ state, gesture }) => void`         | —                      | Called in the receiver after mounting the registered view.                                                  |
| `onReturn`   | `({ state, gesture }) => void`         | —                      | Called in the original frame when the component returns during the same gesture.                            |
| `onFinish`   | `({ state, gesture, placed }) => void` | —                      | Called when a transfer attempt ends. `placed` indicates whether the receiving frame accepted the component. |

### `registerPortalView({ seam, id }, component, props)`

Register the component that a receiving iframe should mount for a `seam` + `id` pair. Call this in every participating iframe before a transfer can arrive. `props` maps the received state snapshot to the component's props. The function and the component itself stay local to each iframe; they are not serialized.

Returns an unregister callback.

### `portalIsPresent(seam, id)`

Returns whether this frame currently owns or has mounted the component.

### `portalSnapshot(seam, id)`

Returns this frame's current local state for the component, or `undefined` if there is no local record.

### `portalTarget(options)`

Use with Svelte's `{@attach ...}` directive to mark an element as a drop target on a seam. While a compatible component is dragged over it, the element gets `data-portal-hover` (accepted) or `data-portal-hover-rejected` (rejected by `accept`). Dropping mounts the component **inside** the target element; dragging it again pulls it back out automatically.

| Option    | Type                                  | Description                                                      |
| :-------- | :------------------------------------ | :--------------------------------------------------------------- |
| `seam`    | `string`                              | Channel name shared by the frames.                               |
| `id`      | `string`                              | Optional view ID to accept. Omit to accept any view on the seam. |
| `accept`  | `(state) => boolean`                  | Return `false` to reject the hovered component.                  |
| `onHover` | `(hovering, accepted, state) => void` | Called when the dragged component enters or leaves the target.   |
| `onDrop`  | `(state) => void`                     | Called after the component lands inside the target.              |

```svelte
<div class="inbox" {@attach portalTarget({ seam: 'desk', id: 'notes' })}>
  Drop notes here
</div>

<style>
  .inbox[data-portal-hover] {
    outline: 2px solid #36796d;
  }
  .inbox[data-portal-hover-rejected] {
    outline: 2px solid #c98a7d;
  }
</style>
```

### `portalChannel(seam)`

Returns a pub/sub bus shared by every frame on the seam for events that are not component transfers (`note:edited`, `presence`, custom payloads). `data` must be `structuredClone`-compatible. Pass `'*'` to `on()` to receive every event; each `on()` returns an unsubscribe function.

```ts
const bus = portalChannel("desk");

bus.send("note:edited", { id: "notes" });
bus.on("note:edited", (data, from) => console.log("edited in", from));
```

## How it works

1. A pointer gesture starts on the source component or its handle.
2. When the pointer enters a sibling iframe, `portal` sends the component ID, the gesture position, and a snapshot of its state over `BroadcastChannel`.
3. The receiving iframe mounts its pre-registered component and takes over tracking the gesture. The source stays visible until the receiver confirms it has mounted the view.
4. The component can move back to the source before release, or remain in the receiving iframe when the gesture ends. If the release point is over a `portalTarget` zone, the component mounts inside that zone instead of the host element's slot.
5. On drop, a clone of the card flies from the release point to its final position (~220 ms) while the real component appears underneath.

While the pointer is over a sibling frame, the card stays clamped to the nearest edge of its own frame instead of being drawn outside that frame.

## Limitations

- Only same-origin sibling iframes on the same page are supported. Separate tabs, cross-origin frames, and mobile interactions are out of scope.
- Transfers bounce between exactly two frames: the current owner and the frame under the pointer. Handing the component to a third frame mid-gesture is not supported; drop it first, then pick it up again.
- A `portalTarget` must be registered in the frame where the component will land. Local drops also work when that frame has registered the view.
- State must be compatible with `structuredClone`. Functions and other non-cloneable values cannot be sent.
- Custom class instances lose their prototype and methods when cloned; keep transferable state in plain data objects.
- Both frames must register the same view ID and compatible component props.

## Demo and development

The project includes a two-iframe demo. Start it with:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, edit the note, and move its top bar between the source and destination frames. Use the placement controls to try `slot` and `drop`.

Useful checks:

```sh
npm run check
npm run build
```

## GitHub Pages deployment

Pushing a commit to `main` runs the GitHub Actions workflow. It checks the
project, builds the site and library, and publishes only the generated `build/`
site to the `gh_pages` branch. The first run creates that branch.

After the first successful run, configure **Settings → Pages → Build and
deployment** to **Deploy from a branch**, then select `gh_pages` and the
`/ (root)` folder. The site will be available at
<https://gaminghackintosh.github.io/frame-portal/>.

## License

[MIT](./LICENSE)
