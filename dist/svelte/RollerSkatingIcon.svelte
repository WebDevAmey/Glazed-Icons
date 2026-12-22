<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/roller-skating.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
