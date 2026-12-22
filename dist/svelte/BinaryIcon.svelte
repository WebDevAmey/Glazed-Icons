<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/binary.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
