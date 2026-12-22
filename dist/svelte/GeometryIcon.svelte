<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/geometry.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
