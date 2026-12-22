<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-mobile-vibration.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
