<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/businessplan.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
