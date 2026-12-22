<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/placeholder.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
