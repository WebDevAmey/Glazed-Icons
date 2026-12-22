<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/square-minus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
