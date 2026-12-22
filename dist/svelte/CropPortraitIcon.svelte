<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/crop-portrait.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
