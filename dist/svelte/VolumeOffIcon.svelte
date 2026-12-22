<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/volume-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
