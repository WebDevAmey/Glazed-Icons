<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/body-scan.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
