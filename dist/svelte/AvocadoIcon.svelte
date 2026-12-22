<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/avocado.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
