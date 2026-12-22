<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-x.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
