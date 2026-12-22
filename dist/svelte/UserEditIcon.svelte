<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/user-edit.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
