<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/folder-pin.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
