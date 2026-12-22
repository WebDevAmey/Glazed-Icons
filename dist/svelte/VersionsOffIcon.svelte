<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/versions-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
