<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/currency-cent.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
