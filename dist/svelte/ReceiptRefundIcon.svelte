<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/receipt-refund.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
