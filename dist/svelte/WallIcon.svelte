<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/wall.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
