<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/tools-kitchen.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
