<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-description.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
