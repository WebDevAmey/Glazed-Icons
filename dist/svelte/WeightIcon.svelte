<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/weight.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
