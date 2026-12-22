<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/receipt-tax.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
