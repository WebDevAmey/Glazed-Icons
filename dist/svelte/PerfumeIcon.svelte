<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/perfume.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
