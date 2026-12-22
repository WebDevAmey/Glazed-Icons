<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/orchid.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
