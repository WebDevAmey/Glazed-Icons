<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/champa.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
