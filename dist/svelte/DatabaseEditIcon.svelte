<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/database-edit.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
