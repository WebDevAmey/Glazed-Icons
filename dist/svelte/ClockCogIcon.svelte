<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/clock-cog.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
