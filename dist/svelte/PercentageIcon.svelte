<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/percentage.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
