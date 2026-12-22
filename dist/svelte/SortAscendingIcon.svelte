<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sort-ascending.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
