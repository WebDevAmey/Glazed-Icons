<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/clock-search.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
