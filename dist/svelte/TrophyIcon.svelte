<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/trophy.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
