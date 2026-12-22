<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mogra.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
