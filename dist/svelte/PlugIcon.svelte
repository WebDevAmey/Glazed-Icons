<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/plug.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
