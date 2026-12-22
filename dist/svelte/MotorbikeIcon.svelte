<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/motorbike.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
