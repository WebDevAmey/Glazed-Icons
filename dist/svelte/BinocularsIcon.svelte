<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/binoculars.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
