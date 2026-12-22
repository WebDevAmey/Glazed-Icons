<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/fish-hook.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
