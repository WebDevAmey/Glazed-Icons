<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-desktop-cog.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
