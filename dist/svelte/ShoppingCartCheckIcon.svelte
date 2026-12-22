<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shopping-cart-check.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
