<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cheese.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
