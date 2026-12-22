<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/crutches.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
