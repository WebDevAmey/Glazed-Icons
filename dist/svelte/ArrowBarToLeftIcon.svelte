<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrow-bar-to-left.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
