<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/lifebuoy-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
