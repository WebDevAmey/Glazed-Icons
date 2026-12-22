<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shopping-cart-search.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
