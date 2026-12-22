<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/passionflower.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
