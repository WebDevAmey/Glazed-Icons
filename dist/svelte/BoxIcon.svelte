<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/box.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
