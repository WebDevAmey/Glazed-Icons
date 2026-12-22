<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-camera-phone.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
