<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ruler-measure.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
