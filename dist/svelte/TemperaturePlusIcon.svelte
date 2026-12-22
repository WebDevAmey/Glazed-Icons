<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/temperature-plus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
