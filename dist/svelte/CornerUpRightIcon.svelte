<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/corner-up-right.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
