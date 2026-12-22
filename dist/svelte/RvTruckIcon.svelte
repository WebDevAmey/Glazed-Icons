<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/rv-truck.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
