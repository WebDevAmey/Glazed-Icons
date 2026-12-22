<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/play-card-star.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
