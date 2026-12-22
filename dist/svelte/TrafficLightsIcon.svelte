<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/traffic-lights.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
