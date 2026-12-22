<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layout-align-right.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
