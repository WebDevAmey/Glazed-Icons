<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/dew.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
