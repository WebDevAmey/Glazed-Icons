<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/heart-search.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
