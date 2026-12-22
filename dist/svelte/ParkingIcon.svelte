<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/parking.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
