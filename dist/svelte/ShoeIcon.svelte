<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shoe.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
