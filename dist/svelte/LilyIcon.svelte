<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/lily.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
