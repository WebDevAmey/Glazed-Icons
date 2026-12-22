<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/building-castle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
