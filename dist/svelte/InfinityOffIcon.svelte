<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/infinity-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
