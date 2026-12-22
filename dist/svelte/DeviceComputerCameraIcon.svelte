<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-computer-camera.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
