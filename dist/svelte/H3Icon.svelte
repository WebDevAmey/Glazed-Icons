<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/h-3.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
