<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/taxi.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
