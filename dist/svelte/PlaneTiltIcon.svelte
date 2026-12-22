<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/plane-tilt.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
