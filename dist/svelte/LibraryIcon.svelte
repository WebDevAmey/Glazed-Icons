<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/library.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
