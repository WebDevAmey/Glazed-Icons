<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/grill.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
