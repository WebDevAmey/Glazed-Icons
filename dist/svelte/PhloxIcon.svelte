<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/phlox.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
