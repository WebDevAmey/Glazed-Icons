<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/morning-glory.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
