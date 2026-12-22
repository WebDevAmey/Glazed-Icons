<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/baguette.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
