<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/rollercoaster.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
