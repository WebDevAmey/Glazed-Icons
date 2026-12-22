<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/triangle-square-circle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
