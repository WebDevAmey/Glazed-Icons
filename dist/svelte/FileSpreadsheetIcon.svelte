<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-spreadsheet.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
