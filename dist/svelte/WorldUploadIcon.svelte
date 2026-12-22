<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/world-upload.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
