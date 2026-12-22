<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/zinnia.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
