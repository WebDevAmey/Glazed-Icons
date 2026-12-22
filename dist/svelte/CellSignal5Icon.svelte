<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cell-signal-5.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
