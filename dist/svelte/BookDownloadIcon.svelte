<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/book-download.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
