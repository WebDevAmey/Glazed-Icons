<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/trending-down.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
