<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/go-game.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
