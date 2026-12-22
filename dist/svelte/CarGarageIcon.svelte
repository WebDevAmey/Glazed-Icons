<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/car-garage.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
