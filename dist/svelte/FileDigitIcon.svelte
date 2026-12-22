<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-digit.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
