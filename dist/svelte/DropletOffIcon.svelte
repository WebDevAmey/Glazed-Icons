<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/droplet-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
