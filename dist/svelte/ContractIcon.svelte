<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/contract.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
