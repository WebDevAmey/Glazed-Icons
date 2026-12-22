<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pick.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
