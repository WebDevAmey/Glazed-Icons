<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/photo-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
