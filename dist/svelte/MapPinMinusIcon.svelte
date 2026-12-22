<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/map-pin-minus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
