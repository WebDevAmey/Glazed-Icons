<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arches.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
