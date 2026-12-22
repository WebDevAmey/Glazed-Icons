<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/beach.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
