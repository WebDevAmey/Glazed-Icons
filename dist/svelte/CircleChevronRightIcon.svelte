<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-chevron-right.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
