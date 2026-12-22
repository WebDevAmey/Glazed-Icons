<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/plane-inflight.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
