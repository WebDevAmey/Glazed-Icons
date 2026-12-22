<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cricket.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
