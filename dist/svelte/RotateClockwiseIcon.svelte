<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/rotate-clockwise.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
