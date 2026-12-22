<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sprout.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
