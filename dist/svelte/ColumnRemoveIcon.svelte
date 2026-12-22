<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/column-remove.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
