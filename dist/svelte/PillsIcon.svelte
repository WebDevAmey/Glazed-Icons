<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pills.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
