<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/clear-formatting.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
