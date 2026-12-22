<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/skateboard.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
