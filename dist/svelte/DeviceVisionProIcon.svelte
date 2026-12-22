<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-vision-pro.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
