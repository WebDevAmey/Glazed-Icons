<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/door-exit.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
