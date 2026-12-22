<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrows-move.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
