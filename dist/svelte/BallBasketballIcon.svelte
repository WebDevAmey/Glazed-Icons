<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ball-basketball.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
