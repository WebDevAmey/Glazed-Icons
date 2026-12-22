<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layout-distribute-vertical.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
