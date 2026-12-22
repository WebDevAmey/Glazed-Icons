<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/building-estate.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
