<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/currency-krone-swedish.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
