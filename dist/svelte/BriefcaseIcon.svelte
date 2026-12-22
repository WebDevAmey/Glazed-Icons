<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/briefcase.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
