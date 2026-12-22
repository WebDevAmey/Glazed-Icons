<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/globe.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
