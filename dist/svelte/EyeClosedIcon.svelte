<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/eye-closed.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
