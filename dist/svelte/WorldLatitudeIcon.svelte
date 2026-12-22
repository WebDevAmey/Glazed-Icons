<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/world-latitude.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
