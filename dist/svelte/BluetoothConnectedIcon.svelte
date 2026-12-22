<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bluetooth-connected.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
