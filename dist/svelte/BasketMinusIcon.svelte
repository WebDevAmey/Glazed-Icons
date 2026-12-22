<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/basket-minus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
