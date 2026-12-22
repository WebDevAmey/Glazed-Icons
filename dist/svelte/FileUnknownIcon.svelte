<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-unknown.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
