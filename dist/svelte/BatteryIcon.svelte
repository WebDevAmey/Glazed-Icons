<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/battery.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
