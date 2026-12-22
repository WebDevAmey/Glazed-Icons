<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/user-square.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
