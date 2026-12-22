<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ghost.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
