<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/clock-24.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
