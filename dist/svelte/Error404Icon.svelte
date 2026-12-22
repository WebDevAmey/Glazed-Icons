<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/error-404.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
