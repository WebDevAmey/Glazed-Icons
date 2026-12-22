<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/antenna-bars-5.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
