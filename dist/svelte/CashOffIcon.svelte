<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cash-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
