<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/currency-dogecoin.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
