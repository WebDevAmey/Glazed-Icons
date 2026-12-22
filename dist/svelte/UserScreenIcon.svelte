<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/user-screen.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
