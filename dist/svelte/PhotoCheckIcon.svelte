<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/photo-check.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
