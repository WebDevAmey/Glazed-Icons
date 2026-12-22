<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/carrot.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
