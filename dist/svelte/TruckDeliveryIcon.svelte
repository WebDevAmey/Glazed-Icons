<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/truck-delivery.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
