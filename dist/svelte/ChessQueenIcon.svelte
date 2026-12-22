<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chess-queen.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
