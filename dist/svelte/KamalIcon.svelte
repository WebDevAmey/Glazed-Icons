<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/kamal.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
