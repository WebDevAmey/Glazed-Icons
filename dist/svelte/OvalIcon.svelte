<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/oval.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
