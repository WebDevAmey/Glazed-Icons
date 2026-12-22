<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/user-plus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
