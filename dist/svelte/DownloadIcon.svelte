<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/download.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
