<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chevron-left.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
