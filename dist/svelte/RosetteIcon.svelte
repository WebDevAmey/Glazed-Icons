<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/rosette.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
