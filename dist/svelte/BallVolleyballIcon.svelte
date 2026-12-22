<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ball-volleyball.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
