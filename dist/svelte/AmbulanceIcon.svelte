<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ambulance.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
