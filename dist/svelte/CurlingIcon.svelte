<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/curling.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
