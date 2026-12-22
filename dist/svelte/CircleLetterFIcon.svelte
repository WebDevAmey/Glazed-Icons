<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-letter-f.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
