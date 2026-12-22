<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrow-down-left.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
