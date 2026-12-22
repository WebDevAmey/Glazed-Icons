<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/rangoli.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
