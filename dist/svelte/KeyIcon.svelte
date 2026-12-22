<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/key.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
