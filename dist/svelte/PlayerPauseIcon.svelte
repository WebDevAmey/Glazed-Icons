<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/player-pause.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
