<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/disc.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
