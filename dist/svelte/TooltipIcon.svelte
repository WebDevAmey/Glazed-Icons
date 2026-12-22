<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/tooltip.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
