<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/crystal-ball.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
