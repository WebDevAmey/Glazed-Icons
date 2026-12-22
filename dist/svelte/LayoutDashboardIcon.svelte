<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layout-dashboard.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
