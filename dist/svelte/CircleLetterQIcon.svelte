<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-letter-q.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
