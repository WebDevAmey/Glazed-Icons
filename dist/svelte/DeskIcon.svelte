<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/desk.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
