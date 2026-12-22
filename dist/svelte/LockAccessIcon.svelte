<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/lock-access.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
