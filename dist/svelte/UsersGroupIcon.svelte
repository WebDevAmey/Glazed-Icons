<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/users-group.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
