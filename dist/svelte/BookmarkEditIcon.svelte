<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bookmark-edit.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
