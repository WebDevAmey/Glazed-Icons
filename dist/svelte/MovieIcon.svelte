<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/movie.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
