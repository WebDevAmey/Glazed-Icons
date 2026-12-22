<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/equal.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
