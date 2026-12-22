<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/barcode.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
