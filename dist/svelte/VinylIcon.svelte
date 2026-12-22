<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/vinyl.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
