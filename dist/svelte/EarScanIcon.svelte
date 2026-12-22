<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ear-scan.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
