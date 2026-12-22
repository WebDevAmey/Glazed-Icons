<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-like.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
