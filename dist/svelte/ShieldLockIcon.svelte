<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shield-lock.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
