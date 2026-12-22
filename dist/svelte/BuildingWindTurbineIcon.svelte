<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/building-wind-turbine.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
