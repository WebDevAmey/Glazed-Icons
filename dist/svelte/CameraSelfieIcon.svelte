<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/camera-selfie.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
