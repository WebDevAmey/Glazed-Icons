<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrows-diagonal.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
