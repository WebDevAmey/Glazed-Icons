<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/plumeria.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
