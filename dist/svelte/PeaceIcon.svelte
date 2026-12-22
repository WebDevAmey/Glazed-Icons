<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/peace.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
