<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shield-check.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
