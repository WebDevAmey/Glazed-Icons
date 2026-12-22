<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/carnation.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
