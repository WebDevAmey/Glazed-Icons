<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/lock-cog.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
