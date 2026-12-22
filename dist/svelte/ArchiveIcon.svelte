<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/archive.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
