<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/matrix.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
