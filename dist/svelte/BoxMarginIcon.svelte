<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/box-margin.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
