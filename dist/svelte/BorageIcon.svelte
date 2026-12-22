<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/borage.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
