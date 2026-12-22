<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/signal-5g.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
