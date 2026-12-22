<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/plant.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
