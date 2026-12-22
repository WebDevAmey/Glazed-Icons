<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/storm.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
