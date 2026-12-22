<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/vector-triangle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
