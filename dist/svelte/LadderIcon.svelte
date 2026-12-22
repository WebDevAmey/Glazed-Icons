<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ladder.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
