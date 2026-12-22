<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/list-letters.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
