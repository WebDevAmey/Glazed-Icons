<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/marsh-marigold.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
