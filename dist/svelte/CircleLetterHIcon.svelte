<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-letter-h.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
