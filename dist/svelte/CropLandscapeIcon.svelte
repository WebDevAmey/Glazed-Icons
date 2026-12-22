<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/crop-landscape.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
