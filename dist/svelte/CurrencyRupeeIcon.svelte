<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/currency-rupee.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
