<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/users-minus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
