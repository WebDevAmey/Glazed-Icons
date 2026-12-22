<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/wifi.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
