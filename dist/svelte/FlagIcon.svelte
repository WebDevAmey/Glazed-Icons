<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/flag.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
