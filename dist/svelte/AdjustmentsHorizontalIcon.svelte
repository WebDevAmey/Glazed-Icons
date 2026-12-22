<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/adjustments-horizontal.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
