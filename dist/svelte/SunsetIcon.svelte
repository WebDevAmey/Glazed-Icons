<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sunset.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
