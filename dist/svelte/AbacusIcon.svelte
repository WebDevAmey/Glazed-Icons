<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/abacus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
