<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/reload.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
