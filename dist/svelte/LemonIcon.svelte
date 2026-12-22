<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/lemon.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
