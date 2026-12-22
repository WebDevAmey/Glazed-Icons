<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/alarm-plus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
