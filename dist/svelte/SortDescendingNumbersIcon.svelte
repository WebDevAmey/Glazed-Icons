<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sort-descending-numbers.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
