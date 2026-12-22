<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/math.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
