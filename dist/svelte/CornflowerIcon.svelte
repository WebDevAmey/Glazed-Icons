<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cornflower.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
