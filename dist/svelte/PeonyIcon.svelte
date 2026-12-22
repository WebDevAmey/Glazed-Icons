<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/peony.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
