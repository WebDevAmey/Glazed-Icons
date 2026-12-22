<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/emergency-bed.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
