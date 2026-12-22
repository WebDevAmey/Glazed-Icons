<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/filter-x.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
