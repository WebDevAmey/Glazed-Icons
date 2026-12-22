<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sort-a-z.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
