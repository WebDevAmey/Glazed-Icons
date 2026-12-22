<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layout-sidebar-right-collapse.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
