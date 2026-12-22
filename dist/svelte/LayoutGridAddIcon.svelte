<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layout-grid-add.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
