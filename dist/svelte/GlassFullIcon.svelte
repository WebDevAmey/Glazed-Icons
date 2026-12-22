<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/glass-full.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
