<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/marigold.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
