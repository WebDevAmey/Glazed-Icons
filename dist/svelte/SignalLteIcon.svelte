<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/signal-lte.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
