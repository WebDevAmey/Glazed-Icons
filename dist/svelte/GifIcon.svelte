<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/gif.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
