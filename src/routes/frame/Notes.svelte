<script lang="ts">
  export type NoteState = {
    title: string;
    text: string;
    count: number;
  };

  let {
    note,
    update,
  }: {
    note: NoteState;
    update: (change: (note: NoteState) => void) => void;
  } = $props();
</script>

<section class="note">
  <div class="handle" data-portal-handle>
    <span class="dot"></span>
    <span class="dot"></span>
    <span class="dot"></span>
    <span class="label">Notes</span>
  </div>

  <div class="content">
    <label>
      <span>Title</span>
      <input
        value={note.title}
        oninput={(event) =>
          update((state) => (state.title = event.currentTarget.value))}
      />
    </label>

    <label>
      <span>Note</span>
      <textarea
        value={note.text}
        oninput={(event) =>
          update((state) => (state.text = event.currentTarget.value))}
        rows="4"></textarea>
    </label>

    <button onclick={() => update((state) => (state.count += 1))}>
      Tapped {note.count} times
    </button>
  </div>
</section>

<style>
  .note {
    overflow: hidden;
    width: 270px;
    border: 1px solid var(--note-border);
    border-radius: 12px;
    background: var(--note-bg);
    box-shadow: 0 12px 32px rgb(23 33 38 / 12%);

    .handle {
      display: flex;
      height: 36px;
      align-items: center;
      gap: 6px;
      padding: 0 12px;
      border-bottom: 1px solid var(--note-handle-line);
      background: var(--note-handle-bg);
      cursor: grab;
      user-select: none;

      &:active {
        cursor: grabbing;
      }

      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--note-dot);
      }

      .label {
        margin-left: 6px;
        color: var(--note-label);
        font-size: 0.72rem;
        font-weight: 650;
      }
    }

    .content {
      display: grid;
      gap: 12px;
      padding: 15px;

      label {
        display: grid;
        gap: 5px;
        color: var(--note-label);
        font-size: 0.72rem;
        font-weight: 650;
      }

      input,
      textarea {
        width: 100%;
        padding: 7px 8px;
        border: 1px solid var(--note-input-line);
        border-radius: 6px;
        background: var(--input-bg);
        color: var(--note-input-ink);
        font: inherit;
        font-size: 0.82rem;
      }

      textarea {
        resize: vertical;
      }

      button {
        justify-self: start;
        padding: 7px 10px;
        border: 0;
        border-radius: 6px;
        background: var(--accent-soft);
        color: var(--accent-ink);
        cursor: pointer;
        font: inherit;
        font-size: 0.76rem;
      }
    }
  }
</style>
