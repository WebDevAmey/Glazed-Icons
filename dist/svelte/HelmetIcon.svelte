<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/helmet.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
