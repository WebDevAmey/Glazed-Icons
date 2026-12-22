<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/firetruck.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
