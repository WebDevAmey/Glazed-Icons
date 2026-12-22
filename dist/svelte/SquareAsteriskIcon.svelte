<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/square-asterisk.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
