<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chart-pie.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
