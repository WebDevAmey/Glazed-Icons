<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/accessible.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
