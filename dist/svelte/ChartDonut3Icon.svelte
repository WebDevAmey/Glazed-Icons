<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chart-donut-3.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
