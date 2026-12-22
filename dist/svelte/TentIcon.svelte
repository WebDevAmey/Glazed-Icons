<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/tent.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
