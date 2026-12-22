<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/current-location.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
