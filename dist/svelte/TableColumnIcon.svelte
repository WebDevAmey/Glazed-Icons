<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/table-column.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
