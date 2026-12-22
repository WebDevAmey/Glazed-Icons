<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shield-pin.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
