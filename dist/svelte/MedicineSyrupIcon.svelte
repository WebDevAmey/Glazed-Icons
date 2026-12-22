<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/medicine-syrup.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
