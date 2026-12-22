<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/camera-rotate.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
