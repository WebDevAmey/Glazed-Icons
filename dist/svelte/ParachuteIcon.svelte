<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/parachute.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
