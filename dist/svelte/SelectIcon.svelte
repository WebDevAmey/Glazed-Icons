<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/select.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
