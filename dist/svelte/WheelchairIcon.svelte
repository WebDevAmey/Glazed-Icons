<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/wheelchair.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
