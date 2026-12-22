<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrow-bar-to-right.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
