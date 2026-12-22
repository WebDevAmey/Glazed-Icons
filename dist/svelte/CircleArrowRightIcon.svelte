<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-arrow-right.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
