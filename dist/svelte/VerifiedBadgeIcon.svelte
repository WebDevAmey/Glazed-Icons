<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/verified-badge.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
