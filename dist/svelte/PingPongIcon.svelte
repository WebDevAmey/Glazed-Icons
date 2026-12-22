<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ping-pong.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
