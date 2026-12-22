<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sock.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
