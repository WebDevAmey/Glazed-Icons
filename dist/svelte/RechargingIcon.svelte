<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/recharging.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
