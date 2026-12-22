<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/http-delete.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
