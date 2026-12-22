<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bus-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
