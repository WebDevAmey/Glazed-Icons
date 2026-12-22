<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/grip-vertical.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
