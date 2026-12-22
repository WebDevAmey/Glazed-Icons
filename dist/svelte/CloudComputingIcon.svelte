<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cloud-computing.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
