<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/tallymarks.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
