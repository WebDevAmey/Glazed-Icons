<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/folder-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
