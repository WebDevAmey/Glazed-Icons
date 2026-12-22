<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chart-scatter.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
