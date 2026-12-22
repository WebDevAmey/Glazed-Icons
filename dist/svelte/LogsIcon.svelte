<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/logs.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
