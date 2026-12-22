<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/brackets-angle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
