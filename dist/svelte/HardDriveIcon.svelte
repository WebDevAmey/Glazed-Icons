<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hard-drive.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
