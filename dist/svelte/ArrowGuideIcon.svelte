<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrow-guide.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
