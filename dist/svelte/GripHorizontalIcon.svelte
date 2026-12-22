<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/grip-horizontal.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
