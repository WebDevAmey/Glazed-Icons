<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/tools-kitchen-3.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
