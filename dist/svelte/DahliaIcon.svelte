<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/dahlia.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
