<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ban.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
