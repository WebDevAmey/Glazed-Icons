<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/badge-4k.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
