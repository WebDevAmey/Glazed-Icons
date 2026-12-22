<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/droplets.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
