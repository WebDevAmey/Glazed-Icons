<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/plane-departure.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
