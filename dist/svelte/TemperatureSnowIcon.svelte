<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/temperature-snow.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
