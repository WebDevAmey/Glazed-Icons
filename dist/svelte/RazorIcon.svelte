<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/razor.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
