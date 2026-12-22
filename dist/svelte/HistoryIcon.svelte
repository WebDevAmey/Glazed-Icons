<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/history.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
