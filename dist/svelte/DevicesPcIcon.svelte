<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/devices-pc.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
