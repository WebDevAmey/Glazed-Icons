<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sos.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
