<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/beta.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
