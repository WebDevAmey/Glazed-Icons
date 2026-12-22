<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bug-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
