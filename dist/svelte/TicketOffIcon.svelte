<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ticket-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
