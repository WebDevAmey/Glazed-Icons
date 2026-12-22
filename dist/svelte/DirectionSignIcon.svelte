<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/direction-sign.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
