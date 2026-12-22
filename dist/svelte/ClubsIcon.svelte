<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/clubs.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
