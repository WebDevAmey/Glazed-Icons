<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cast.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
