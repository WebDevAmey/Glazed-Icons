<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/forbid.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
