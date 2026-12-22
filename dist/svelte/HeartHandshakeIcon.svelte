<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/heart-handshake.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
