<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrow-big-right.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
