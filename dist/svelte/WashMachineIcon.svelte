<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/wash-machine.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
