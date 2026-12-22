<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/omega.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
