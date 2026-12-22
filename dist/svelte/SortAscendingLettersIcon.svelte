<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sort-ascending-letters.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
