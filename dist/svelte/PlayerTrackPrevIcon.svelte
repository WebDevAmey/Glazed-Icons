<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/player-track-prev.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
