<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/target-arrow.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
