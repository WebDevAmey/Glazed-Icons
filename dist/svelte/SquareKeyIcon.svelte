<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/square-key.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
