<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pool.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
