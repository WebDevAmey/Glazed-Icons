<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/player-track-next.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
