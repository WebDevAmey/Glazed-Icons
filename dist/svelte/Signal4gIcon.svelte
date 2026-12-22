<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/signal-4g.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
