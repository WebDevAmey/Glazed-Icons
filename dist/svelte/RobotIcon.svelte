<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/robot.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
