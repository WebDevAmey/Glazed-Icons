<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/basket.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
