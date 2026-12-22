<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/stretching.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
