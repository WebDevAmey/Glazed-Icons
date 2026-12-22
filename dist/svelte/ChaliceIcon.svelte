<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chalice.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
