<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mushroom.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
