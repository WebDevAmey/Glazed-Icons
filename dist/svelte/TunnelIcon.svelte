<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/tunnel.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
