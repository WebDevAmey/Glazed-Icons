<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/quatrefoil.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
