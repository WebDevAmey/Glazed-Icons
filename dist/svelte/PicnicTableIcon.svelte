<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/picnic-table.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
