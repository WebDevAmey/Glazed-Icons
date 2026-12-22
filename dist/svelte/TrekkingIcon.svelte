<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/trekking.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
