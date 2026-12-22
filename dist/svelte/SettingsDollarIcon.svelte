<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/settings-dollar.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
