<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/haze.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
