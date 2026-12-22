<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/battery-1.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
