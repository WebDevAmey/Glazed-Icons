<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/flame.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
