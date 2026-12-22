<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/tide.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
