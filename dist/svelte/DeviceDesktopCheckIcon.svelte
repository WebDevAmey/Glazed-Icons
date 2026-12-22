<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-desktop-check.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
