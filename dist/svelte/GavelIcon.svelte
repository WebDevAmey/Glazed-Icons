<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/gavel.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
