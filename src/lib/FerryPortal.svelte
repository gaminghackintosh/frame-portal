<script lang="ts">
  import { untrack } from "svelte";
  import type { portalView } from "./ferry.svelte";

  let {
    view,
    snapshot,
    onState,
  }: {
    view: portalView;
    snapshot: unknown;
    onState: (state: unknown) => void;
  } = $props();

  let viewState = $state(untrack(() => snapshot));
  let RenderView = $derived(view.component);
  let viewProps = $derived(view.props(viewState));

  $effect(() => {
    onState($state.snapshot(viewState));
  });
</script>

<RenderView {...viewProps} />
