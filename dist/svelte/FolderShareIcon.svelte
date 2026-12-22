<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/folder-share.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
