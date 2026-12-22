<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/strata.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
