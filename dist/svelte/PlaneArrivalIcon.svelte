<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/plane-arrival.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
