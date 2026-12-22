<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/address-book.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
