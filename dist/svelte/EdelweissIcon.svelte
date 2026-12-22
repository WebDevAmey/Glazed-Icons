<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/edelweiss.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
