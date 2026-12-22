<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/receipt-dollar.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
