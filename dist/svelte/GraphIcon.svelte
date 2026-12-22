<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/graph.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
