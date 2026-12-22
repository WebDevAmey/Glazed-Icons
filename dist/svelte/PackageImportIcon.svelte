<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/package-import.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
