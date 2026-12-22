<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shopping-cart-plus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
