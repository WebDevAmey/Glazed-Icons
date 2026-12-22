<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cash-register.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
