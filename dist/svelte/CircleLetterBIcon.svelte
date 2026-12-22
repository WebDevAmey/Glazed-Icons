<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-letter-b.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
