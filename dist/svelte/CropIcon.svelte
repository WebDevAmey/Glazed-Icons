<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/crop.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
