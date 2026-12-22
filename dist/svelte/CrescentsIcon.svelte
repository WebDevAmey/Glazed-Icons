<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/crescents.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
