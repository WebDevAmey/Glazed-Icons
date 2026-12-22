<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/uv-index.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
