<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/power.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
