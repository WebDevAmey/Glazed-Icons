<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chess-bishop.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
