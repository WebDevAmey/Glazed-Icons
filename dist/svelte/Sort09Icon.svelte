<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sort-0-9.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
