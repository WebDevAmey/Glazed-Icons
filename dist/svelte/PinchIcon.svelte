<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pinch.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
