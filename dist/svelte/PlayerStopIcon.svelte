<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/player-stop.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
