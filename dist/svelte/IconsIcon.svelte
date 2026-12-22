<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/icons.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
