<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-letter-n.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
