<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/glass-gin.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
