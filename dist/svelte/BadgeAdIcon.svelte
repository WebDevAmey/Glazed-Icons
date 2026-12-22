<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/badge-ad.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
