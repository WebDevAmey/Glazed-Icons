<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/parking-circle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
