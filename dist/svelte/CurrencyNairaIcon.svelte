<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/currency-naira.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
