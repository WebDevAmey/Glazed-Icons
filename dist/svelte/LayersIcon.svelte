<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layers.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
