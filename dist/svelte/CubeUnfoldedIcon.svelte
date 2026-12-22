<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cube-unfolded.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
