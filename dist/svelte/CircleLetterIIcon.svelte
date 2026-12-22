<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-letter-i.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
