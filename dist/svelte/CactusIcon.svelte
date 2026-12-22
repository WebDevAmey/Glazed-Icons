<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cactus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
