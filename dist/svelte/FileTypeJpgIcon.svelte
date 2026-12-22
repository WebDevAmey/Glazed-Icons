<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-type-jpg.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
