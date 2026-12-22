<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/server-cog.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
