<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/matchstick.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
