<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/microscope-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
