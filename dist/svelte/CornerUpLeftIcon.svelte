<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/corner-up-left.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
