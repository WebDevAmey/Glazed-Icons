<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/csv.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
