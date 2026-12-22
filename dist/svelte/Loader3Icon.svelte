<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/loader-3.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
