<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/play-basketball.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
