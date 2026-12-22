<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrow-big-up.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
