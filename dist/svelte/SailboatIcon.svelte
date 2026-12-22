<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sailboat.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
