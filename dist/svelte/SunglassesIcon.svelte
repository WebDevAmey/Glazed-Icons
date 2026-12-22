<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sunglasses.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
