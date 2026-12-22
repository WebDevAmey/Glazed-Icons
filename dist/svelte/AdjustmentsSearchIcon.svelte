<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/adjustments-search.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
