<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/puzzle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
