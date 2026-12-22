<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-import.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
