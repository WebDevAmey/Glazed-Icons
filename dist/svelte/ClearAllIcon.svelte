<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/clear-all.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
