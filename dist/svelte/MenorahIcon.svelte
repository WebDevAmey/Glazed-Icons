<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/menorah.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
