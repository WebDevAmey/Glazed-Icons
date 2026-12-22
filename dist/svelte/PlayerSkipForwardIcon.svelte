<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/player-skip-forward.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
