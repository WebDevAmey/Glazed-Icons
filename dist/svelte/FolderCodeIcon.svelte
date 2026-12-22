<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/folder-code.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
