<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/asterisk.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
