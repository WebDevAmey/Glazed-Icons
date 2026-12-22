<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/brain.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
