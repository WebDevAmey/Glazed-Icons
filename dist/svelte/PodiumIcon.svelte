<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/podium.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
