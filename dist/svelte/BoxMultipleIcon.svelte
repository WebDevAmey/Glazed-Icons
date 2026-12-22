<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/box-multiple.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
