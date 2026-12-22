<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-check.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
