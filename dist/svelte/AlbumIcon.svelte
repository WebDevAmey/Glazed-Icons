<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/album.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
