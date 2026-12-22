<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cross.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
