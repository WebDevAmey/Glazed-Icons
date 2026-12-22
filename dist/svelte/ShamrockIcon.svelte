<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shamrock.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
