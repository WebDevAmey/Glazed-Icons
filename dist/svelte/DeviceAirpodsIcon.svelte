<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-airpods.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
