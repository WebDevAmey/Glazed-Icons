<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/satellite.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
