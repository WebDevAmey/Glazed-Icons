<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrows-up-down.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
