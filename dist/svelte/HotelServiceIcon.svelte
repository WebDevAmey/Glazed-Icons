<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hotel-service.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
