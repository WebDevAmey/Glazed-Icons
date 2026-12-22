<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/player-play.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
