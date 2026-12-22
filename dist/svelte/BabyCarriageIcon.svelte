<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/baby-carriage.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
