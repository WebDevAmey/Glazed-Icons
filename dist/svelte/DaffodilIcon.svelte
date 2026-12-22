<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/daffodil.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
