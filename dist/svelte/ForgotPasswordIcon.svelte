<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/forgot-password.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
