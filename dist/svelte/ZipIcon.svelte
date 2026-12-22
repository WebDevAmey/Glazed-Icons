<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/zip.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
