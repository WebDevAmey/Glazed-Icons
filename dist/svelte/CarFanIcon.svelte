<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/car-fan.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
