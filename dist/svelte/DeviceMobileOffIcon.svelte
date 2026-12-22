<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-mobile-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
