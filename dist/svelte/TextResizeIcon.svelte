<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/text-resize.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
