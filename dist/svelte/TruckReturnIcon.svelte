<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/truck-return.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
