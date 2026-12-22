<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/quote.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
