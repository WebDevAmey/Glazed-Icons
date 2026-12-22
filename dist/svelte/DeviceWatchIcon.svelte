<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-watch.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
