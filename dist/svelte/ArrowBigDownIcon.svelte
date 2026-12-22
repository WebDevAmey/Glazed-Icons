<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrow-big-down.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
