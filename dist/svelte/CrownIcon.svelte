<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/crown.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
