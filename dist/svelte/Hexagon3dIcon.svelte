<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hexagon-3d.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
