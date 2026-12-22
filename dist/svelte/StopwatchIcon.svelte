<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/stopwatch.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
