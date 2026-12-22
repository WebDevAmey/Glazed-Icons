<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/badge-hd.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
