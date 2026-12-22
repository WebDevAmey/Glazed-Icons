<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/windsock.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
