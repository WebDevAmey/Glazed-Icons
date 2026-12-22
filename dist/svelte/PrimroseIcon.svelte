<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/primrose.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
