<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-chevron-up.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
