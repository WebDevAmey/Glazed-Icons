<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cake.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
