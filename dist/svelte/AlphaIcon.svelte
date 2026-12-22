<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/alpha.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
