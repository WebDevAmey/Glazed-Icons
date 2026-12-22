<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chart-bar-popular.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
