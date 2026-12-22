<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/copyright.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
