<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/folder-heart.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
