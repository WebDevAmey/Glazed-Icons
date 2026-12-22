<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/charging-pile.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
