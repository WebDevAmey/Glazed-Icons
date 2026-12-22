<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/backpack.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
