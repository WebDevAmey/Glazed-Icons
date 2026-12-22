<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/folder.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
