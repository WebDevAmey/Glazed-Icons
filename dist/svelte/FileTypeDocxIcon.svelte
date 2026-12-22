<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-type-docx.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
