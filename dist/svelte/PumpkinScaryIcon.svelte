<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pumpkin-scary.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
