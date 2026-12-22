<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/view-360.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
