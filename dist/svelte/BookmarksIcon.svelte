<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bookmarks.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
