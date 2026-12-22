<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hospital-circle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
