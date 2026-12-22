<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/slice.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
