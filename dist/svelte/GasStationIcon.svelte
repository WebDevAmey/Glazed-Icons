<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/gas-station.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
