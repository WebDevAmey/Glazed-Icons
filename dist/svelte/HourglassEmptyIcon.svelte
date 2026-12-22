<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hourglass-empty.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
