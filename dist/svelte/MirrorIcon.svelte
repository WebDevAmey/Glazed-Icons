<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mirror.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
