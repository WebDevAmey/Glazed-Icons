<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/play-football.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
