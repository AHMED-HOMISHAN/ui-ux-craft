<!-- The drawn icon family (references/icons.md). Decoration: the words beside it carry the meaning. -->
<script lang="ts">
  import { drawnIcon } from './drawn-icons.js';

  type Props = { name: string; size?: number; outline?: boolean; face?: boolean };
  let { name, size = 28, outline = false, face = true }: Props = $props();
</script>

<span aria-hidden="true" style="display: inline-grid; place-items: center; flex: none">
  <!-- Built from the drawings in this project, never from user text, so {@html} is safe here. -->
  {@html drawnIcon(name, { size, outline, face })}
</span>
