<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/server-2.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
