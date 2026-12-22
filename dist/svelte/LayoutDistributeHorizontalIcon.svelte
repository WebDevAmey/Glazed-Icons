<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layout-distribute-horizontal.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
