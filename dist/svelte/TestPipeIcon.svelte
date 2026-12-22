<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/test-pipe.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
