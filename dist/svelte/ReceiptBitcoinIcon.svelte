<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/receipt-bitcoin.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
