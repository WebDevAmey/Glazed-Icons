<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/eyeglass.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
