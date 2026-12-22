<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-tv.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
