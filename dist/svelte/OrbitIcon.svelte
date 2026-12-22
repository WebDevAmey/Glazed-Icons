<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/orbit.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
