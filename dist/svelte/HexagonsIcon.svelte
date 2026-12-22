<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hexagons.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
