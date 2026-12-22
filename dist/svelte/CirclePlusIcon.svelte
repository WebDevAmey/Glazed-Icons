<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-plus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
