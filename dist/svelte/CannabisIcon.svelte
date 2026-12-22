<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cannabis.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
