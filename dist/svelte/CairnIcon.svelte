<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cairn.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
