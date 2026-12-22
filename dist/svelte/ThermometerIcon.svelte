<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/thermometer.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
