<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chevrons-left.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
