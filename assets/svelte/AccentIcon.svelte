<script lang="ts">
  import { accentIcon, type AccentIconProps } from './accent-icons.js';

  let { name, ...options }: AccentIconProps = $props();
</script>

<span aria-hidden="true" style="display: inline-grid; place-items: center; flex: none">
  {@html accentIcon(name, options)}
</span>
