<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/table-row.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
