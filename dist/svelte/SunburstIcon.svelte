<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sunburst.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
