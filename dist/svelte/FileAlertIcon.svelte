<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-alert.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
