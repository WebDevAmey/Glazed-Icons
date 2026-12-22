<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/prescription.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
