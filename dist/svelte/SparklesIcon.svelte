<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sparkles.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
