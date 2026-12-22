<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/virus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
