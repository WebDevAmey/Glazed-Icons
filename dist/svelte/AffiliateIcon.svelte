<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/affiliate.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
