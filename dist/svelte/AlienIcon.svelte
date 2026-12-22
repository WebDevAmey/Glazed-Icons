<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/alien.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
