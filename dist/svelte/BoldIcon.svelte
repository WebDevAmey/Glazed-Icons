<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bold.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
