<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-heart-monitor.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
