<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/clematis.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
