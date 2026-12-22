<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/binary-tree.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
