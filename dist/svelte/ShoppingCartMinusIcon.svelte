<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shopping-cart-minus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
