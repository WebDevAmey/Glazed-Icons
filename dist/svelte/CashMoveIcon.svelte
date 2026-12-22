<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cash-move.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
