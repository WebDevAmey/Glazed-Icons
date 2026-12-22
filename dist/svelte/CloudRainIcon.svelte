<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cloud-rain.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
