<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/user-hexagon.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
