<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/map.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
