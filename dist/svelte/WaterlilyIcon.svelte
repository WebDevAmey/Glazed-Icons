<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/waterlily.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
