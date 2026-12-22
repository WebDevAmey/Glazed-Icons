<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/player-skip-back.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
