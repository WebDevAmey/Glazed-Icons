<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/stairs.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
