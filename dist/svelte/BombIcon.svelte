<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bomb.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
