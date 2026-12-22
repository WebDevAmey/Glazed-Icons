<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/variable.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
