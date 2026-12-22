<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-phone.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
