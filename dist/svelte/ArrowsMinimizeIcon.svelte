<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrows-minimize.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
