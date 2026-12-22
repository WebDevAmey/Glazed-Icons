<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/schema.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
