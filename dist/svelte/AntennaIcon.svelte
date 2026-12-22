<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/antenna.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
