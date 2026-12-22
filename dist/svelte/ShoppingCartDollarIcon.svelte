<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shopping-cart-dollar.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
