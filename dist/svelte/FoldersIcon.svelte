<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/folders.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
