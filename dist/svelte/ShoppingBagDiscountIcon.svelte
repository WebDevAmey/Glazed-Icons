<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shopping-bag-discount.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
