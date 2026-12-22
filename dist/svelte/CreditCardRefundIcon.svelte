<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/credit-card-refund.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
