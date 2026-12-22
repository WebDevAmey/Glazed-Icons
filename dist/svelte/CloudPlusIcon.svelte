<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cloud-plus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
