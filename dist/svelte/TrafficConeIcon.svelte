<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/traffic-cone.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
