<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/air-conditioning.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
