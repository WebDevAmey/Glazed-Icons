<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/facets.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
