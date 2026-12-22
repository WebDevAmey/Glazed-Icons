<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/milkshake.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
