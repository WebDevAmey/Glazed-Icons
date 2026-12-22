<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/camera-check.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
