<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/fidget-spinner.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
