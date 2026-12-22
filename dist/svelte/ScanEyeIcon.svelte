<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/scan-eye.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
