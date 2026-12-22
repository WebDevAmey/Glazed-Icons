<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/frangipani.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
