<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/wheat.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
