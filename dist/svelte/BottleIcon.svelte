<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bottle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
