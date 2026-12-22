<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layout-list.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
