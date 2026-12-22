<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrows-split.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
