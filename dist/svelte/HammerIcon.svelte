<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hammer.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
