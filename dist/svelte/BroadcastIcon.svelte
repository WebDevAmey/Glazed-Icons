<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/broadcast.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
