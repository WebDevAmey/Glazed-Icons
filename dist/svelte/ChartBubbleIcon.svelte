<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chart-bubble.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
