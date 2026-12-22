<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ferry.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
