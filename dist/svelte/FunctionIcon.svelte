<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/function.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
