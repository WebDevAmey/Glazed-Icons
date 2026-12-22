<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layout-align-middle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
