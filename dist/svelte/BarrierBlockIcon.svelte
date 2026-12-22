<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/barrier-block.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
