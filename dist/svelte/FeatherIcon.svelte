<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/feather.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
