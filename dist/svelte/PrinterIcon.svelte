<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/printer.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
