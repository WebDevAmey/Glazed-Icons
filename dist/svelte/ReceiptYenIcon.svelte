<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/receipt-yen.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
