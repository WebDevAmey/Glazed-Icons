<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/doorway.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
