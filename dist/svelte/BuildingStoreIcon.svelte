<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/building-store.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
